import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Clock, Flag, Grid3X3, X } from 'lucide-react';
import type { Lang } from '../../types/course';
import { QuestionCard } from './QuestionCard';
import { formatClock, formatDuration, getSetLabel, isTypingTarget, scrollToQuizSection } from './quizUtils';
import type { ExamPaletteFilter, ExamReviewFilter, ShuffledExamQuestion } from './quizUtils';

export interface ExamRunnerProps {
  lang: Lang;
  questions: ShuffledExamQuestion[];
  answers: Record<string, number>;
  flags: Set<string>;
  index: number;
  mode: 'exam' | 'practice';
  submitted: boolean;
  reviewFilter: ExamReviewFilter;
  secondsLeft: number | null;
  startedAt: number;
  finishedAt: number | null;
  title?: string;
  bookmarks: Set<string>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onToggleFlag: (questionId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onNavigate: (questionIndex: number) => void;
  onReviewFilterChange: (filter: ExamReviewFilter) => void;
  onSubmit: () => void;
  onRetryMissed: (missedQuestions: ShuffledExamQuestion[]) => void;
  onExit: () => void;
}

function dismissBackdrop(e: MouseEvent<HTMLDialogElement>) {
  if (e.target !== e.currentTarget) return;
  const { left, right, top, bottom } = e.currentTarget.getBoundingClientRect();
  if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) {
    e.currentTarget.close();
  }
}

export function ExamRunner({
  lang, questions, answers, flags, index, mode, submitted, reviewFilter, secondsLeft,
  startedAt, finishedAt, title, bookmarks, onSelectAnswer, onToggleFlag, onToggleBookmark,
  onNavigate, onReviewFilterChange, onSubmit, onRetryMissed, onExit,
}: ExamRunnerProps) {
  const vi = lang === 'vi';
  const [paletteFilter, setPaletteFilter] = useState<ExamPaletteFilter>('all');
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const confirm = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const advanceTimer = useRef<number | undefined>(undefined);
  const total = questions.length;
  const rows = questions.map((q, i) => {
    const picked = answers[q.id];
    const status = picked === undefined ? 'skipped' : picked === q.displayCorrectIndex ? 'correct' : 'wrong';
    return { q, i, status, flagged: flags.has(q.id) } as const;
  });
  const skippedCount = rows.filter(r => r.status === 'skipped').length;
  const wrongCount = rows.filter(r => r.status === 'wrong').length;
  const correctCount = total - skippedCount - wrongCount;
  const flaggedCount = rows.filter(r => r.flagged).length;
  const answered = total - skippedCount;
  const missedQuestions = rows.filter(r => r.status !== 'correct').map(r => r.q);
  const filter = submitted ? reviewFilter : paletteFilter;
  const visible = rows.filter(r => {
    if (filter === 'all') return true;
    if (filter === 'flagged') return r.flagged;
    return r.status === (filter === 'unanswered' ? 'skipped' : filter);
  });
  const position = Math.max(0, visible.findIndex(r => r.i === index));
  const active = visible[position];
  const current = active?.i;
  const previous = visible[position - 1]?.i;
  const next = visible[position + 1]?.i;

  useEffect(() => {
    if (current !== undefined && current !== index) onNavigate(current);
  }, [current, index, onNavigate]);

  useLayoutEffect(() => {
    if (submitted) {
      confirm.current?.close();
      sheet.current?.close();
    }
    scrollToQuizSection(submitted ? '.exam-result-banner' : '.exam-runner');
  }, [submitted, startedAt]);

  function navigate(i: number) {
    onNavigate(i);
    scrollToQuizSection('.exam-runner');
  }

  useEffect(() => {
    return () => window.clearTimeout(advanceTimer.current);
  }, [current, filter, submitted, startedAt, autoAdvance, next]);

  function select(option: number) {
    if (submitted || !active || option >= active.q.displayOptions.length) return;
    window.clearTimeout(advanceTimer.current);
    onSelectAnswer(active.q.id, option);
    if (autoAdvance && mode === 'exam' && next !== undefined) {
      advanceTimer.current = window.setTimeout(() => navigate(next), 260);
    }
  }

  useEffect(() => {
    function keydown(e: KeyboardEvent) {
      if (!active || e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey || e.altKey ||
        isTypingTarget(e.target) || document.querySelector('dialog[open]')) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const target = e.key === 'ArrowLeft' ? previous : next;
        if (target !== undefined) navigate(target);
      } else if (e.key.toLowerCase() === 'm') {
        if (!e.repeat) onToggleFlag(active.q.id);
      } else if (!submitted && /^[1-6]$/.test(e.key)) {
        if (!e.repeat) select(Number(e.key) - 1);
      } else return;
      e.preventDefault();
    }
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  });

  const labels = {
    all: vi ? 'Tất cả' : 'All',
    unanswered: vi ? 'Chưa làm' : 'Unanswered',
    correct: vi ? 'Đúng' : 'Correct',
    wrong: vi ? 'Sai' : 'Wrong',
    skipped: vi ? 'Bỏ trống' : 'Skipped',
    flagged: vi ? 'Đánh dấu' : 'Flagged',
  };
  const gridTitle = vi ? 'Bảng câu hỏi' : 'Question grid';
  const questionLabel = vi ? 'Câu' : 'Question';
  const submitLabel = vi ? 'Nộp bài' : 'Submit';
  const progress = (vi ? 'Đã trả lời ' : 'Answered ') + answered + '/' + total;
  const timer = submitted
    ? formatDuration(Math.max(1, Math.round(((finishedAt ?? startedAt) - startedAt) / 1000)), lang)
    : secondsLeft === null
      ? (vi ? 'Không giới hạn' : 'Unlimited')
      : formatClock(secondsLeft);
  const clock = (
    <span className={`exam-timer tabular${!submitted && secondsLeft !== null && secondsLeft <= 300 ? ' is-low' : ''}`}>
      <Clock size={15} aria-hidden="true" /> {timer}
    </span>
  );
  function openDialog(dialog: HTMLDialogElement | null) {
    window.clearTimeout(advanceTimer.current);
    dialog?.showModal();
  }
  const submitButton = (
    <button type="button" className="btn btn--primary" onClick={() => openDialog(confirm.current)}>{submitLabel}</button>
  );

  const exitButton = !submitted && answered > 0 && confirmExit ? (
    <div className="quiz-inline-confirm">
      <button type="button" className="btn quiz-action-sm quiz-btn-danger" onClick={onExit}>
        {vi ? 'Xác nhận hủy' : 'Confirm exit'}
      </button>
      <button type="button" className="btn quiz-action-sm" onClick={() => setConfirmExit(false)}>
        {vi ? 'Tiếp tục làm' : 'Keep going'}
      </button>
    </div>
  ) : (
    <button
      type="button"
      className="btn"
      onClick={() => {
        if (!submitted && answered > 0) setConfirmExit(true);
        else onExit();
      }}
    >
      {vi ? 'Thoát về tạo đề' : 'Back to builder'}
    </button>
  );

  function filterButton(value: ExamPaletteFilter | ExamReviewFilter, count: number) {
    return (
      <button type="button" className={filter === value ? 'lab-tab is-active' : 'lab-tab'}
        aria-pressed={filter === value} disabled={!count && value !== 'all'}
        onClick={() => {
          if (submitted && value !== 'unanswered') onReviewFilterChange(value);
          else if (value !== 'wrong' && value !== 'skipped') setPaletteFilter(value);
        }}>
        {labels[value]}{value !== 'all' && ` (${count})`}
      </button>
    );
  }

  const palette = (
    <>
      <div className="quiz-filters" role="group" aria-label={vi ? 'Lọc câu hỏi' : 'Filter questions'}>
        {filterButton('all', total)}
        {submitted ? (
          <>
            {filterButton('wrong', wrongCount)}
            {filterButton('skipped', skippedCount)}
          </>
        ) : filterButton('unanswered', skippedCount)}
        {filterButton('flagged', flaggedCount)}
      </div>
      <div className="exam-grid">
        {visible.map(({ q, i, status, flagged }) => {
          const reveal = submitted || (mode === 'practice' && status !== 'skipped');
          const state = reveal ? labels[status] : status === 'skipped' ? labels.unanswered : (vi ? 'Đã làm' : 'Answered');
          const color = reveal ? (status === 'correct' ? 'right' : status) : status === 'skipped' ? 'empty' : 'done';
          return (
            <button key={q.id} type="button" aria-current={current === i ? 'step' : undefined}
              aria-label={`${questionLabel} ${i + 1}, ${state}${flagged ? ', ' + labels.flagged : ''}`}
              className={`exam-cell is-${color}${current === i ? ' is-current' : ''}${flagged ? ' is-flagged' : ''}`}
              onClick={() => { sheet.current?.close(); navigate(i); }}>
              {i + 1}
            </button>
          );
        })}
      </div>
    </>
  );

  function jumpTo(value: 'unanswered' | 'flagged') {
    confirm.current?.close();
    setPaletteFilter(value);
    const first = rows.find(r => value === 'flagged' ? r.flagged : r.status === 'skipped');
    if (first) navigate(first.i);
  }

  const q = active?.q;
  return (
    <>
      {title && <h2 className="step-card__title">{title}</h2>}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {!submitted && (secondsLeft === 300 || secondsLeft === 60) &&
          (vi ? `Còn ${secondsLeft / 60} phút` : secondsLeft === 300 ? '5 minutes left' : '1 minute left')}
      </div>
      {submitted && (
        <section className="exam-result-banner">
          <div className="exam-result-banner__head">
            <div>
              <div className="exam-result-banner__kicker">
                {vi ? 'Kết quả bài kiểm tra' : 'Exam Result'} · {timer}
              </div>
              <div className="exam-result-banner__score tabular">
                {(10 * correctCount / (total || 1)).toFixed(2)} <span>/ 10</span>
              </div>
              <div className="quiz-progress-stats tabular" style={{ marginTop: 8 }}>
                <span className="quiz-stat-pill is-ok">{labels.correct}: {correctCount}</span>
                <span className="quiz-stat-pill is-err">{labels.wrong}: {wrongCount}</span>
                <span className="quiz-stat-pill">{labels.skipped}: {skippedCount}</span>
              </div>
            </div>
            <div className="exam-result-banner__actions">
              <button
                type="button"
                className="btn btn--primary"
                disabled={!missedQuestions.length}
                onClick={() => onRetryMissed(missedQuestions)}
              >
                {vi ? 'Làm lại câu sai & bỏ trống' : 'Retry wrong & skipped'} ({missedQuestions.length})
              </button>
              <button type="button" className="btn" onClick={onExit}>
                {vi ? 'Tạo đề mới' : 'New exam'}
              </button>
            </div>
          </div>

          <div className="exam-chapter-breakdown">
            <h3 className="mock-label">{vi ? 'Tỷ lệ đúng theo chương' : 'Accuracy by chapter'}</h3>
            <div className="exam-chapter-list">
              {Array.from(new Set(questions.map(item => item.chapterId))).sort((a, b) => a - b).map(id => {
                const chapter = rows.filter(r => r.q.chapterId === id);
                const correct = chapter.filter(r => r.status === 'correct').length;
                const label = getSetLabel(id, lang);
                return (
                  <div key={id} className="exam-chapter-row tabular">
                    <span className="exam-chapter-row__lbl">{label}</span>
                    <progress aria-label={label} max={chapter.length} value={correct} />
                    <span className="exam-chapter-row__val">{correct}/{chapter.length} ({Math.round(correct * 100 / chapter.length)}%)</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <div className="exam-runner">
        <div>
          {q ? (
            <QuestionCard
              lang={lang}
              metaLeft={`${questionLabel} ${active.i + 1}/${total} · ${getSetLabel(q.chapterId, lang)}`}
              metaRight={(
                <>
                  <button type="button" className={active.flagged ? 'bookmark-btn is-saved' : 'bookmark-btn'}
                    aria-label={vi ? 'Đánh dấu câu hỏi' : 'Flag question'} aria-pressed={active.flagged}
                    onClick={() => onToggleFlag(q.id)}>
                    <Flag size={17} fill={active.flagged ? 'currentColor' : 'none'} aria-hidden="true" />
                  </button>
                  <button type="button" className={bookmarks.has(q.id) ? 'bookmark-btn is-saved' : 'bookmark-btn'}
                    aria-label={vi ? 'Lưu vào ngân hàng' : 'Bookmark in question bank'} aria-pressed={bookmarks.has(q.id)}
                    onClick={() => onToggleBookmark(q.id)}>
                    <Bookmark size={17} fill={bookmarks.has(q.id) ? 'currentColor' : 'none'} aria-hidden="true" />
                  </button>
                </>
              )}
              prompt={q.prompt}
              options={q.displayOptions}
              imgs={q.imgs}
              imgAltPrefix={vi ? 'Hình minh họa' : 'Question image'}
              pickedIndex={answers[q.id]}
              correctIndex={q.displayCorrectIndex}
              reveal={submitted || (mode === 'practice' && answers[q.id] !== undefined)}
              disabled={submitted}
              showShortcutHints={!submitted}
              explanation={q.explanation}
              onSelectOption={select}
              footer={(
                <div className="exam-nav-row">
                  <button type="button" className="btn" disabled={previous === undefined}
                    onClick={() => previous !== undefined && navigate(previous)}>
                    <ChevronLeft size={16} aria-hidden="true" />{vi ? 'Câu trước' : 'Previous'}
                  </button>
                  <span className="quiz-kbd-hint">
                    {!submitted && `1–${Math.min(6, q.displayOptions.length)} ${vi ? 'chọn' : 'select'} · `}
                    {vi ? '←/→ chuyển · M đánh dấu' : '←/→ navigate · M flag'}
                  </span>
                  <button type="button" className="btn btn--primary" disabled={next === undefined}
                    onClick={() => next !== undefined && navigate(next)}>
                    {vi ? 'Câu sau' : 'Next'}<ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
            />
          ) : (
            <div className="quiz-card" role="status">
              {vi ? 'Không còn câu nào trong bộ lọc này.' : 'No questions left in this filter.'}
              {filterButton('all', total)}
            </div>
          )}
          {!submitted && mode === 'exam' && (
            <label className="mock-toggle">
              <input type="checkbox" checked={autoAdvance} onChange={e => setAutoAdvance(e.target.checked)} />
              {vi ? 'Tự chuyển câu sau khi chọn' : 'Auto-advance after answering'}
            </label>
          )}
        </div>
        <aside className="quiz-card exam-palette" aria-label={gridTitle}>
          <div className="exam-palette__top">{clock}<span className="tabular">{progress}</span></div>
          {palette}
          <div className="exam-palette__actions">
            {!submitted && submitButton}
            {exitButton}
          </div>
        </aside>
      </div>
      <div className="exam-mobile-bar">
        {clock}
        <span className="tabular" aria-label={progress}>{answered}/{total}</span>
        <button type="button" className="btn" aria-label={gridTitle} aria-haspopup="dialog" onClick={() => openDialog(sheet.current)}>
          <Grid3X3 size={18} aria-hidden="true" />
        </button>
        {!submitted && submitButton}
      </div>
      <dialog
        className="quiz-dialog exam-sheet-dialog"
        ref={sheet}
        onClose={() => setConfirmExit(false)}
        {...({ closedby: 'any' } as Record<string, string>)}
        onClick={dismissBackdrop}
        aria-label={gridTitle}
      >
        <div className="exam-palette__top">
          <strong>{gridTitle}</strong>
          <button type="button" className="btn" aria-label={vi ? 'Đóng' : 'Close'} onClick={() => sheet.current?.close()}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {palette}
        {!submitted && <div className="exam-palette__actions">{exitButton}</div>}
      </dialog>
      {!submitted && (
        <dialog
          className="quiz-dialog"
          ref={confirm}
          {...({ closedby: 'any' } as Record<string, string>)}
          onClick={dismissBackdrop}
          aria-label={submitLabel}
        >
          <h2 className="step-card__title">{vi ? 'Nộp bài?' : 'Submit exam?'}</h2>
          <p>{progress}</p>
          <p>{vi ? `Chưa làm ${skippedCount} câu` : `Unanswered questions: ${skippedCount}`}</p>
          <p>{vi ? `Đang đánh dấu ${flaggedCount} câu` : `Flagged questions: ${flaggedCount}`}</p>
          <div className="quiz-filters">
            <button type="button" className="btn" disabled={!skippedCount} onClick={() => jumpTo('unanswered')}>
              {vi ? 'Xem câu chưa làm' : 'View unanswered'}
            </button>
            <button type="button" className="btn" disabled={!flaggedCount} onClick={() => jumpTo('flagged')}>
              {vi ? 'Xem câu đánh dấu' : 'View flagged'}
            </button>
          </div>
          <div className="quiz-dialog__actions">
            <button type="button" className="btn" onClick={() => confirm.current?.close()}>
              {vi ? 'Quay lại kiểm tra' : 'Back to review'}
            </button>
            <button type="button" className="btn btn--primary" onClick={() => { confirm.current?.close(); onSubmit(); }}>
              {vi ? 'Xác nhận nộp bài' : 'Confirm submission'}
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
