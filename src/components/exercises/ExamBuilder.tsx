import { useState } from 'react';
import { Bookmark, Clock, Play, RotateCcw, Shuffle, Zap } from 'lucide-react';
import type { Lang } from '../../types/course';
import { formatDuration, PTIT_SETS } from './quizUtils';
import type { ExamAttemptRecord, ExamSourceFilter, PtitQuestion } from './quizUtils';

export interface ExamLaunchConfig {
  chapters: number[];
  source: ExamSourceFilter;
  count: number;
  minutes: number;
  mode: 'exam' | 'practice';
  shuffleQ: boolean;
  shuffleOpt: boolean;
  title?: string;
}

export interface ExamBuilderProps {
  lang: Lang;
  bank: PtitQuestion[] | null;
  bankError: boolean;
  bankAnswers: Record<string, number>;
  bookmarks: Set<string>;
  history: ExamAttemptRecord[];
  onRetryLoad: () => void;
  onStartExam: (config: ExamLaunchConfig) => void;
  onClearHistory: () => void;
}

const sets = PTIT_SETS.filter(s => s.id !== 0);
const allChapters = sets.map(s => s.id);
const sources: ExamSourceFilter[] = ['all', 'unanswered', 'wrong', 'bookmarked'];

export function ExamBuilder({
  lang, bank, bankError, bankAnswers, bookmarks, history, onRetryLoad, onStartExam, onClearHistory,
}: ExamBuilderProps) {
  const vi = lang === 'vi';
  const [chapters, setChapters] = useState(allChapters);
  const [source, setSource] = useState<ExamSourceFilter>('all');
  const [mockCount, setMockCount] = useState<number | 'all'>(60);
  const [mode, setMode] = useState<ExamLaunchConfig['mode']>('exam');
  const [minutes, setMinutes] = useState(60);
  const [shuffleQ, setShuffleQ] = useState(true);
  const [shuffleOpt, setShuffleOpt] = useState(true);
  const [confirmClear, setConfirmClear] = useState(false);

  const matches = (q: PtitQuestion, filter: ExamSourceFilter) => {
    const answer = bankAnswers[q.id];
    switch (filter) {
      case 'all': return true;
      case 'unanswered': return answer === undefined;
      case 'wrong': return answer !== undefined && answer !== q.correctIndex;
      case 'bookmarked': return bookmarks.has(q.id);
    }
  };
  const questions = bank ?? [];
  const scope = questions.filter(q => chapters.includes(q.chapterId));
  const poolCount = scope.filter(q => matches(q, source)).length;
  const actualCount = mockCount === 'all' ? poolCount : Math.min(poolCount, mockCount);
  const sourceLabels = {
    all: vi ? 'Tất cả' : 'All',
    unanswered: vi ? 'Chưa làm' : 'Unanswered',
    wrong: vi ? 'Chỉ câu sai' : 'Incorrect only',
    bookmarked: vi ? 'Chỉ câu đã lưu' : 'Bookmarked only',
  };
  const modes = {
    exam: vi ? 'Thi thử bấm giờ' : 'Timed exam',
    practice: vi ? 'Luyện tập hiện đáp án ngay' : 'Practice with instant feedback',
  };
  const duration = (m: number) => m ? m + (vi ? ' phút' : ' min') : (vi ? 'Không giới hạn' : 'Unlimited');
  const questionCount = (n: number) => n + (vi ? ' câu' : n === 1 ? ' question' : ' questions');
  const presets = [
    { title: vi ? 'Đề chuẩn PTIT' : 'Standard PTIT exam', count: 60, minutes: 60, source: 'all', icon: Clock },
    { title: vi ? 'Kiểm tra nhanh' : 'Quick test', count: 20, minutes: 15, source: 'all', icon: Zap },
    { title: vi ? 'Luyện toàn bộ câu làm sai' : 'Practice all mistakes', count: questions.filter(q => matches(q, 'wrong')).length, minutes: 0, source: 'wrong', icon: RotateCcw },
    { title: vi ? 'Luyện câu đã lưu' : 'Practice bookmarks', count: questions.filter(q => matches(q, 'bookmarked')).length, minutes: 0, source: 'bookmarked', icon: Bookmark },
  ] as const;

  function choices<T extends string | number>(
    label: string, values: readonly T[], selected: T, select: (value: NoInfer<T>) => void, caption: (value: T) => string,
  ) {
    return (
      <div role="group" aria-label={label}>
        <div className="mock-label">{label}</div>
        <div className="quiz-filters">
          {values.map(value => (
            <button key={value} type="button" className={selected === value ? 'lab-tab is-active' : 'lab-tab'}
              aria-pressed={selected === value} onClick={() => select(value)}>
              {caption(value)}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="quiz-card mock-builder">
        {bankError ? (
          <div role="alert">
            {vi ? 'Không tải được ngân hàng câu hỏi.' : 'Could not load the question bank.'}
            <button type="button" className="btn" onClick={onRetryLoad}>{vi ? 'Thử lại' : 'Retry'}</button>
          </div>
        ) : !bank ? <p role="status">{vi ? 'Đang tải câu hỏi…' : 'Loading questions…'}</p> : (
          <>
            <div className="exam-presets">
              {presets.map(({ title, count, minutes: time, source: filter, icon: Icon }) => (
                <button type="button" key={filter + time} className="exam-preset-btn" disabled={!count || !bank.length}
                  onClick={() => onStartExam({
                    chapters: allChapters, source: filter, count, minutes: time, title,
                    mode: time ? 'exam' : 'practice', shuffleQ, shuffleOpt,
                  })}>
                  <Icon size={18} aria-hidden="true" />
                  <strong>{title}</strong>
                  <small>{questionCount(count)} · {duration(time)}</small>
                </button>
              ))}
            </div>
            <div className="mock-builder__grid">
              <div>
                <div className="mock-label">{vi ? 'Phạm vi chương' : 'Chapters'}</div>
                <div className="quiz-filters">
                  <button type="button" className="btn quiz-action-sm" onClick={() => setChapters(allChapters)}>
                    {vi ? 'Chọn tất cả' : 'Select all'}
                  </button>
                  <button type="button" className="btn quiz-action-sm" onClick={() => setChapters([])}>
                    {vi ? 'Bỏ chọn' : 'Clear selection'}
                  </button>
                </div>
                <div className="mock-checks">
                  {sets.map(({ id, short }) => {
                    const checked = chapters.includes(id);
                    return (
                      <label key={id} className={checked ? 'mock-check is-checked' : 'mock-check'}>
                        <input type="checkbox" checked={checked}
                          onChange={() => setChapters(checked ? chapters.filter(c => c !== id) : [...chapters, id])} />
                        {short[lang]} ({questions.filter(q => q.chapterId === id && matches(q, source)).length})
                      </label>
                    );
                  })}
                </div>
                {choices(vi ? 'Nguồn câu hỏi' : 'Question source', sources, source, setSource,
                  f => sourceLabels[f] + ' (' + scope.filter(q => matches(q, f)).length + ')')}
              </div>
              <div>
                {choices(vi ? 'Số câu' : 'Questions', [20, 40, 50, 60, 'all'] as const, mockCount, setMockCount,
                  n => n === 'all' ? sourceLabels.all : String(n))}
                {choices(vi ? 'Chế độ' : 'Mode', ['exam', 'practice'] as const, mode, setMode, m => modes[m])}
                {mode === 'exam' && choices(vi ? 'Thời gian' : 'Time limit', [0, 15, 30, 60, 100], minutes, setMinutes, duration)}
                <div className="mock-toggles">
                  <label className="mock-toggle">
                    <input type="checkbox" checked={shuffleQ} onChange={e => setShuffleQ(e.target.checked)} />
                    <span>{vi ? 'Xáo trộn câu hỏi' : 'Shuffle questions'}</span>
                  </label>
                  <label className="mock-toggle">
                    <input type="checkbox" checked={shuffleOpt} onChange={e => setShuffleOpt(e.target.checked)} />
                    <Shuffle size={15} aria-hidden="true" />
                    <span>{vi ? 'Xáo trộn đáp án thông minh' : 'Smart option shuffle'}</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="mock-summary" aria-live="polite">
              <div>
                <strong>
                  {questionCount(actualCount)} · {mode === 'exam' ? duration(minutes) : (vi ? 'Không giới hạn' : 'Unlimited')} · {modes[mode]}
                </strong>
                {!poolCount ? (
                  <p className="mock-summary__warn">
                    {vi ? 'Không có câu phù hợp. Hãy chọn thêm chương hoặc đổi nguồn.' : 'No matches. Add chapters or change the source.'}
                  </p>
                ) : mockCount !== 'all' && poolCount < mockCount && (
                  <p className="mock-summary__warn">
                    {vi ? `Chỉ có ${poolCount} trong ${mockCount} câu yêu cầu.` : `Only ${poolCount} of ${mockCount} requested questions are available.`}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="btn btn--primary"
                disabled={!actualCount}
                onClick={() =>
                  onStartExam({
                    chapters,
                    source,
                    count: actualCount,
                    minutes: mode === 'exam' ? minutes : 0,
                    mode,
                    shuffleQ,
                    shuffleOpt,
                  })
                }
              >
                <Play size={16} aria-hidden="true" />
                <span>{vi ? 'Bắt đầu làm bài' : 'Start exam'}</span>
              </button>
            </div>
          </>
        )}
      </section>
      {history.length > 0 && (
        <section className="quiz-card exam-history">
          <h2 className="step-card__title">{vi ? 'Lịch sử gần đây' : 'Recent attempts'}</h2>
          {[...history].sort((a, b) => b.timestamp - a.timestamp).slice(0, 8).map(h => (
            <div key={h.id} className="exam-history__row tabular">
              <strong>{h.score10.toFixed(2)}/10</strong>{' '}
              <span>{vi ? `Đúng ${h.correct} · Sai ${h.wrong} · Trống ${h.skipped}` : `Correct ${h.correct} · Wrong ${h.wrong} · Skipped ${h.skipped}`}</span>
              {' · '}{formatDuration(h.durationSec, lang)}{' · '}
              <time>{new Date(h.timestamp).toLocaleString(vi ? 'vi-VN' : 'en-US', { dateStyle: 'short', timeStyle: 'short' })}</time>
            </div>
          ))}
          {confirmClear ? (
            <div className="quiz-inline-confirm">
              {vi ? 'Xóa toàn bộ lịch sử?' : 'Clear all attempts?'}
              <button type="button" className="btn" onClick={() => setConfirmClear(false)}>{vi ? 'Hủy' : 'Cancel'}</button>
              <button type="button" className="btn quiz-btn-danger" onClick={() => { setConfirmClear(false); onClearHistory(); }}>
                {vi ? 'Xác nhận xóa' : 'Confirm deletion'}
              </button>
            </div>
          ) : (
            <button type="button" className="btn quiz-action-sm" onClick={() => setConfirmClear(true)}>
              {vi ? 'Xóa lịch sử' : 'Clear history'}
            </button>
          )}
        </section>
      )}
    </>
  );
}
