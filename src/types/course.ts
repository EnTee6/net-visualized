export type Lang = 'vi' | 'en';

export type AppMode = 'tutorials' | 'playground' | 'exercises' | 'reference';

export type StepKind =
  | 'concept'
  | 'how'
  | 'depth'
  | 'example'
  | 'problem'
  | 'tradeoff'
  | 'recap';

export interface BiText {
  vi: string;
  en: string;
}

export type StepBlock =
  | {
      type: 'callout';
      variant: 'insight' | 'tip' | 'warning';
      label: BiText;
      text: BiText;
    }
  | {
      type: 'formula';
      label: BiText;
      expression: string;
      note?: BiText;
    }
  | {
      type: 'table';
      headers: BiText[];
      rows: (string | BiText)[][];
    }
  | {
      type: 'code';
      caption?: BiText;
      code: string;
    }
  | {
      type: 'sequence';
      items: { title: BiText; detail: BiText }[];
    }
  | {
      type: 'stat';
      value: string;
      label: BiText;
      detail?: BiText;
    }
  | {
      type: 'checklist';
      items: BiText[];
    };

export type SceneId =
  | 'internet-edge-core'
  | 'packet-vs-circuit'
  | 'delay-loss-throughput'
  | 'protocol-layers-security'
  | 'web-http-caching'
  | 'ftp-email-smtp'
  | 'dns-hierarchy'
  | 'p2p-video-sockets'
  | 'mux-demux-udp'
  | 'rdt-pipelining'
  | 'tcp-mechanics'
  | 'tcp-congestion-control'
  | 'router-architecture'
  | 'ipv4-cidr-dhcp-nat'
  | 'routing-algorithms'
  | 'internet-routing-bgp'
  | 'link-error-detection'
  | 'multiple-access-mac'
  | 'ethernet-arp-switches'
  | 'day-in-the-life';

export interface LessonStep {
  id: number;
  shortTitle: BiText;
  title: BiText;
  kind: StepKind;
  paragraphs: BiText[];
  blocks?: StepBlock[];
  objectiveIndex?: number;
  sceneVariant?: string;
}

export interface Lesson {
  slug: SceneId;
  chapterId: number;
  lessonNumber: number;
  durationMin: number;
  title: BiText;
  summary: BiText;
  objectives: BiText[];
  steps: LessonStep[];
}

export interface Chapter {
  id: number;
  code: string;
  title: BiText;
  subtitle: BiText;
}

export interface QuizQuestion {
  id: string;
  chapterId: number;
  difficulty: 'core' | 'calc' | 'trap';
  prompt: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}
