import { createElement, type ReactNode } from 'react';
import type { Lang } from '../../types/course';

export interface PtitQuestion {
  id: string;
  chapterId: number;
  setName: string;
  tag?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  imgs?: string[];
}

export interface ShuffledExamQuestion extends PtitQuestion {
  displayOptions: string[];
  displayCorrectIndex: number;
  optionsPreserved?: boolean;
}

export interface PersistedExamSession {
  questions: ShuffledExamQuestion[];
  answers: Record<string, number>;
  flags: string[];
  index: number;
  submitted: boolean;
  reviewFilter: ExamReviewFilter;
  mode: 'exam' | 'practice';
  quizLang: Lang;
  startedAt: number;
  finishedAt: number | null;
  deadline: number | null;
  title?: string;
}

export interface ExamAttemptRecord {
  id: string;
  timestamp: number;
  mode: 'exam' | 'practice';
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  score10: number;
  durationSec: number;
  chapters: number[];
}

export type QuizTab = 'bank' | 'mock' | 'bilingual';
export type BankStatusFilter = 'all' | 'unanswered' | 'wrong' | 'bookmarked';
export type BankViewMode = 'list' | 'focus';
export type ExamSourceFilter = 'all' | 'unanswered' | 'wrong' | 'bookmarked';
export type ExamPaletteFilter = 'all' | 'unanswered' | 'flagged';
export type ExamReviewFilter = 'all' | 'wrong' | 'skipped' | 'flagged';

export const QUIZ_TABS: QuizTab[] = ['bank', 'mock', 'bilingual'];
export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export const BANK_ANSWERS_KEY = 'net-vis-ptit-answers-v1';
export const BANK_BOOKMARKS_KEY = 'net-vis-ptit-bookmarks-v1';
export const BI_ANSWERS_KEY = 'net-vis-bi-answers-v1';
export const EXAM_SESSION_KEY = 'net-vis-exam-session-v1';
export const EXAM_HISTORY_KEY = 'net-vis-exam-history-v1';
export const QUIZ_LANG_KEY = 'net-vis-quiz-lang-v1';

export function getBankAnswersKey(quizLang: Lang): string {
  return quizLang === 'en' ? 'net-vis-ptit-answers-en-v1' : BANK_ANSWERS_KEY;
}

export function getBankBookmarksKey(quizLang: Lang): string {
  return quizLang === 'en' ? 'net-vis-ptit-bookmarks-en-v1' : BANK_BOOKMARKS_KEY;
}

export function getExamHistoryKey(quizLang: Lang): string {
  return quizLang === 'en' ? 'net-vis-exam-history-en-v1' : EXAM_HISTORY_KEY;
}

export function loadQuizLang(fallback: Lang): Lang {
  try {
    const saved = localStorage.getItem(QUIZ_LANG_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
    return fallback;
  } catch {
    return fallback;
  }
}

export function saveQuizLang(quizLang: Lang) {
  try {
    localStorage.setItem(QUIZ_LANG_KEY, quizLang);
  } catch {
    // ignore
  }
}

export const PTIT_SETS = [
  { id: 0, count: 408, short: { vi: 'Tất cả', en: 'All' }, label: { vi: 'Tất cả (408)', en: 'All (408)' } },
  { id: 1, count: 110, short: { vi: 'Ch.1', en: 'Ch.1' }, label: { vi: 'Chương 1 (110)', en: 'Chapter 1 (110)' } },
  { id: 2, count: 55, short: { vi: 'Ch.2', en: 'Ch.2' }, label: { vi: 'Chương 2 (55)', en: 'Chapter 2 (55)' } },
  { id: 3, count: 48, short: { vi: 'Ch.3', en: 'Ch.3' }, label: { vi: 'Chương 3 (48)', en: 'Chapter 3 (48)' } },
  { id: 4, count: 83, short: { vi: 'Ch.4', en: 'Ch.4' }, label: { vi: 'Chương 4 (83)', en: 'Chapter 4 (83)' } },
  { id: 5, count: 52, short: { vi: 'Ch.5', en: 'Ch.5' }, label: { vi: 'Chương 5 (52)', en: 'Chapter 5 (52)' } },
  { id: 6, count: 60, short: { vi: 'Đề mẫu', en: 'Sample' }, label: { vi: 'Đề thi mẫu (60)', en: 'Sample Exam (60)' } },
];

const POSITIONAL_OPTION_PATTERNS = [
  /\b[a-d]\s*(và|&|,|hoặc)\s*[a-d]\b/i,
  /\b(cả|đáp án|phương án|câu|ý)\s*([a-d]|hai|ba|bốn|2|3|4|trên|đều)\b/i,
  /\btất cả(\s+các)?\s+(đáp án|phương án|ý|câu|trên|đều|những)/i,
  /\b(không có (đáp án|phương án|câu) nào|các phương án trên|các đáp án trên)\b/i,
  /\b(all of the above|all the above|all of these|none of the above|none of these|both \(?[a-d]\)? (and|&) \(?[a-d]\)?|answers? [a-d] (and|&) [a-d]|[a-d]\s*(and|&|,|or)\s*[a-d]\s*(are|both)?)\b/i,
];

export function isOptionShuffleSafe(options: string[]): boolean {
  return !options.some((opt) => POSITIONAL_OPTION_PATTERNS.some((re) => re.test(opt)));
}

export function stripAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function prepareExamQuestions(
  pool: PtitQuestion[],
  count: number,
  shuffleQ: boolean,
  shuffleOpt: boolean,
): ShuffledExamQuestion[] {
  const picked = (shuffleQ ? shuffleArray(pool) : pool).slice(0, Math.min(count, pool.length));
  return picked.map((q) => {
    if (!shuffleOpt || !isOptionShuffleSafe(q.options)) {
      return {
        ...q,
        displayOptions: q.options,
        displayCorrectIndex: q.correctIndex,
        optionsPreserved: shuffleOpt && !isOptionShuffleSafe(q.options),
      };
    }
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
    const mixed = shuffleArray(indexed);
    return {
      ...q,
      displayOptions: mixed.map((m) => m.text),
      displayCorrectIndex: mixed.findIndex((m) => m.isCorrect),
    };
  });
}

export function scrollToQuizSection(selector: string) {
  // Wait for the new question and the sticky header to finish layout.
  window.requestAnimationFrame(() => {
    const target = document.querySelector(selector);
    if (!target) return;
    const top = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
    window.scrollBy({ top: target.getBoundingClientRect().top - top - 12, behavior: 'instant' });
  });
}

export function renderInlineCode(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return createElement('code', { key: i, className: 'inline-code' }, part.slice(1, -1));
    }
    return createElement('span', { key: i }, part);
  });
}

export function loadRecord(key: string): Record<string, number> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, number>) : {};
  } catch {
    return {};
  }
}

export function saveRecord(key: string, value: Record<string, number>) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

export function loadStringSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? new Set(arr.filter((x): x is string => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

export function saveStringSet(key: string, value: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...value]));
  } catch {
    // ignore storage quota errors
  }
}

export function loadExamHistory(quizLang: Lang = 'vi'): ExamAttemptRecord[] {
  try {
    const raw = localStorage.getItem(getExamHistoryKey(quizLang));
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? (arr as ExamAttemptRecord[]).slice(0, 8) : [];
  } catch {
    return [];
  }
}

export function saveExamHistory(records: ExamAttemptRecord[], quizLang: Lang = 'vi') {
  try {
    localStorage.setItem(getExamHistoryKey(quizLang), JSON.stringify(records.slice(0, 8)));
  } catch {
    // ignore
  }
}

export function loadExamSession(): PersistedExamSession | null {
  try {
    const raw = sessionStorage.getItem(EXAM_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedExamSession> & { onlyWrong?: boolean };
    if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) return null;
    return {
      questions: parsed.questions,
      answers: parsed.answers ?? {},
      flags: Array.isArray(parsed.flags) ? parsed.flags : [],
      index: typeof parsed.index === 'number' ? parsed.index : 0,
      submitted: Boolean(parsed.submitted),
      reviewFilter: parsed.reviewFilter ?? (parsed.onlyWrong ? 'wrong' : 'all'),
      mode: parsed.mode === 'practice' ? 'practice' : 'exam',
      quizLang: parsed.quizLang === 'en' ? 'en' : 'vi',
      startedAt: typeof parsed.startedAt === 'number' ? parsed.startedAt : Date.now(),
      finishedAt: typeof parsed.finishedAt === 'number' ? parsed.finishedAt : null,
      deadline: typeof parsed.deadline === 'number' ? parsed.deadline : null,
      title: parsed.title,
    };
  } catch {
    return null;
  }
}

export function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function formatDuration(sec: number, lang: Lang): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  if (m === 0) return lang === 'vi' ? `${s} giây` : `${s}s`;
  return lang === 'vi' ? `${m}p ${s}s` : `${m}m ${s}s`;
}

export function getSetLabel(chapterId: number, lang: Lang): string {
  const found = PTIT_SETS.find((s) => s.id === chapterId);
  if (found) return found.short[lang];
  return lang === 'vi' ? `Ch.${chapterId}` : `Ch.${chapterId}`;
}

export function isTypingTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return el.isContentEditable;
}
