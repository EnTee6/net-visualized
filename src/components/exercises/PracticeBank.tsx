import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  LayoutList,
  Play,
  RotateCcw,
  Search,
  SquareStack,
} from 'lucide-react';
import type { Lang } from '../../types/course';
import { QuestionCard } from './QuestionCard';
import {
  type BankStatusFilter,
  type BankViewMode,
  isTypingTarget,
  LETTERS,
  PTIT_SETS,
  type PtitQuestion,
  scrollToQuizSection,
  stripAccents,
} from './quizUtils';

const PAGE_SIZE = 20;

export interface PracticeBankProps {
  lang: Lang;
  bank: PtitQuestion[] | null;
  bankError: boolean;
  bankAnswers: Record<string, number>;
  bookmarks: Set<string>;
  onRetryLoad: () => void;
  onAnswer: (questionId: string, optionIndex: number) => void;
  onToggleBookmark: (questionId: string) => void;
  onResetScope: (setId: number) => void;
  onLaunchQuickDrill?: (source: 'wrong' | 'bookmarked', setId: number) => void;
}

export function PracticeBank({
  lang,
  bank,
  bankError,
  bankAnswers,
  bookmarks,
  onRetryLoad,
  onAnswer,
  onToggleBookmark,
  onResetScope,
  onLaunchQuickDrill,
}: PracticeBankProps) {
  const [compact, setCompact] = useState(false);
  const [selectedSet, setSelectedSet] = useState<number>(1);
  const [statusFilter, setStatusFilter] = useState<BankStatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<BankViewMode>('list');
  const [studyRevealAll, setStudyRevealAll] = useState(false);
  const [page, setPage] = useState(1);
  const [focusIdx, setFocusIdx] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);

  // Keep recently answered questions visible under 'unanswered'/'wrong' filters so explanations don't vanish
  const [touchedIds, setTouchedIds] = useState<Set<string>>(() => new Set());

  const resetViewContext = useCallback(() => {
    setPage(1);
    setFocusIdx(0);
    setTouchedIds(new Set());
    setConfirmReset(false);
  }, []);

  const bankFiltered = useMemo(() => {
    if (!bank) return [];
    const normQ = stripAccents(searchQuery.trim());
    return bank.filter((q) => {
      if (selectedSet !== 0 && q.chapterId !== selectedSet) return false;
      const ans = bankAnswers[q.id];
      const keepVisible = touchedIds.has(q.id);
      if (statusFilter === 'unanswered' && ans !== undefined && !keepVisible) return false;
      if (statusFilter === 'wrong' && !keepVisible && (ans === undefined || ans === q.correctIndex)) return false;
      if (statusFilter === 'bookmarked' && !bookmarks.has(q.id)) return false;
      if (normQ) {
        const hay = stripAccents(`${q.prompt} ${q.options.join(' ')} ${q.explanation}`);
        if (!hay.includes(normQ)) return false;
      }
      return true;
    });
  }, [bank, selectedSet, statusFilter, searchQuery, bankAnswers, bookmarks, touchedIds]);

  const bankStats = useMemo(() => {
    if (!bank) return { total: 0, answered: 0, correct: 0, wrong: 0, unanswered: 0, bookmarked: 0 };
    const scope = selectedSet === 0 ? bank : bank.filter((q) => q.chapterId === selectedSet);
    let answered = 0;
    let correct = 0;
    let bookmarked = 0;
    for (const q of scope) {
      if (bookmarks.has(q.id)) bookmarked++;
      const a = bankAnswers[q.id];
      if (a !== undefined) {
        answered++;
        if (a === q.correctIndex) correct++;
      }
    }
    return {
      total: scope.length,
      answered,
      correct,
      wrong: answered - correct,
      unanswered: scope.length - answered,
      bookmarked,
    };
  }, [bank, selectedSet, bankAnswers, bookmarks]);

  const totalPages = Math.max(1, Math.ceil(bankFiltered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => bankFiltered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [bankFiltered, safePage],
  );

  const safeFocusIdx = Math.min(focusIdx, Math.max(0, bankFiltered.length - 1));
  const focusQuestion = viewMode === 'focus' ? bankFiltered[safeFocusIdx] : undefined;

  const handleSelectOption = useCallback(
    (questionId: string, optionIndex: number) => {
      setTouchedIds((prev) => {
        if (prev.has(questionId)) return prev;
        const next = new Set(prev);
        next.add(questionId);
        return next;
      });
      onAnswer(questionId, optionIndex);
    },
    [onAnswer],
  );

  // Keyboard shortcuts for Focus mode: 1-6 select option, Left/Right navigate, B bookmark
  useEffect(() => {
    if (viewMode !== 'focus' || !focusQuestion) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.isComposing ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        isTypingTarget(e.target) ||
        document.querySelector('dialog[open]')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        if (safeFocusIdx < bankFiltered.length - 1) {
          e.preventDefault();
          setFocusIdx(safeFocusIdx + 1);
          scrollToQuizSection('.quiz-focus-wrap');
        }
        return;
      }
      if (e.key === 'ArrowLeft') {
        if (safeFocusIdx > 0) {
          e.preventDefault();
          setFocusIdx(safeFocusIdx - 1);
          scrollToQuizSection('.quiz-focus-wrap');
        }
        return;
      }
      if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        onToggleBookmark(focusQuestion.id);
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= focusQuestion.options.length) {
        e.preventDefault();
        handleSelectOption(focusQuestion.id, num - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, focusQuestion, safeFocusIdx, bankFiltered.length, onToggleBookmark, handleSelectOption]);

  const progressPct = bankStats.total > 0 ? Math.round((bankStats.answered / bankStats.total) * 100) : 0;
  const accuracyPct = bankStats.answered > 0 ? Math.round((bankStats.correct / bankStats.answered) * 100) : 0;

  // Compact page numbers around current page
  const visiblePageNums = useMemo(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const nums = new Set<number>([1, totalPages, safePage, safePage - 1, safePage + 1]);
    return [...nums].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
  }, [totalPages, safePage]);

  const renderCard = (q: PtitQuestion, displayNum: number, showShortcuts: boolean) => {
    const picked = bankAnswers[q.id];
    const isAnswered = picked !== undefined;
    const isBookmarked = bookmarks.has(q.id);
    const reveal = isAnswered || studyRevealAll;

    return (
      <QuestionCard
        key={q.id}
        lang={lang}
        metaLeft={
          <span>
            {lang === 'vi' ? `Câu ${displayNum}` : `Q${displayNum}`}
            {viewMode === 'focus' ? ` / ${bankFiltered.length}` : ''} · {q.tag ?? q.setName}
          </span>
        }
        metaRight={
          <>
            {isAnswered && (
              <span className={`kind-pill ${picked === q.correctIndex ? 'kind--example' : 'kind--problem'}`}>
                {picked === q.correctIndex
                  ? lang === 'vi'
                    ? 'Đúng'
                    : 'Correct'
                  : lang === 'vi'
                    ? `Sai · Đáp án ${LETTERS[q.correctIndex]}`
                    : `Wrong · Ans ${LETTERS[q.correctIndex]}`}
              </span>
            )}
            <button
              type="button"
              className={`bookmark-btn${isBookmarked ? ' is-saved' : ''}`}
              aria-pressed={isBookmarked}
              onClick={() => onToggleBookmark(q.id)}
              aria-label={
                isBookmarked
                  ? lang === 'vi'
                    ? 'Bỏ lưu câu hỏi'
                    : 'Remove bookmark'
                  : lang === 'vi'
                    ? 'Lưu câu hỏi để ôn lại'
                    : 'Bookmark question'
              }
              title={isBookmarked ? (lang === 'vi' ? 'Bỏ lưu' : 'Saved') : lang === 'vi' ? 'Đánh dấu ôn lại' : 'Save'}
            >
              <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
              <span>{isBookmarked ? (lang === 'vi' ? 'Đã lưu' : 'Saved') : lang === 'vi' ? 'Lưu' : 'Save'}</span>
            </button>
          </>
        }
        prompt={q.prompt}
        options={q.options}
        imgs={q.imgs}
        imgAltPrefix={lang === 'vi' ? `Minh họa câu ${displayNum}` : `Question ${displayNum} figure`}
        pickedIndex={picked}
        correctIndex={q.correctIndex}
        reveal={reveal}
        showShortcutHints={showShortcuts}
        explanation={q.explanation}
        onSelectOption={(oi) => handleSelectOption(q.id, oi)}
        footer={
          viewMode === 'focus' ? (
            <div className="exam-nav-row">
              <button
                type="button"
                className="btn"
                disabled={safeFocusIdx <= 0}
                onClick={() => {
                  setFocusIdx(safeFocusIdx - 1);
                  scrollToQuizSection('.quiz-focus-wrap');
                }}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>{lang === 'vi' ? 'Câu trước' : 'Previous'}</span>
              </button>
              <span className="quiz-kbd-hint" aria-hidden="true">
                {lang === 'vi' ? '1–4 chọn · ←/→ chuyển · B lưu' : '1–4 pick · ←/→ nav · B save'}
              </span>
              <button
                type="button"
                className="btn btn--primary"
                disabled={safeFocusIdx >= bankFiltered.length - 1}
                onClick={() => {
                  setFocusIdx(safeFocusIdx + 1);
                  scrollToQuizSection('.quiz-focus-wrap');
                }}
              >
                <span>{lang === 'vi' ? 'Câu tiếp theo' : 'Next'}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          ) : undefined
        }
      />
    );
  };

  return (
    <div id="quiz-panel-bank" role="tabpanel" aria-labelledby="quiz-tab-bank">
      <button className="btn bank-toggle" type="button" aria-expanded={!compact}
        aria-controls="bank-tools" onClick={() => setCompact(!compact)}>
        {compact ? (lang === 'vi' ? 'Mở bộ lọc' : 'Show filters') : (lang === 'vi' ? 'Thu gọn bộ lọc' : 'Hide filters')}
        <span>{PTIT_SETS.find(set => set.id === selectedSet)?.label[lang]}{searchQuery || statusFilter !== 'all' ? ' · ' + bankFiltered.length : ''}</span>
      </button>
      <div id="bank-tools" hidden={compact}>
        <div className="quiz-filters" role="group" aria-label={lang === 'vi' ? 'Chọn bộ đề' : 'Choose quiz set'}>
          {PTIT_SETS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={selectedSet === s.id}
              className={`lab-tab${selectedSet === s.id ? ' is-active' : ''}`}
              onClick={() => {
                setSelectedSet(s.id);
                resetViewContext();
              }}
            >
              {s.label[lang]}
            </button>
          ))}
        </div>

        {/* Progress & Quick Actions Strip */}
        <div className="quiz-progress-panel">
          <div className="quiz-progress-panel__top">
            <div className="quiz-progress-stats tabular">
              <span>
                {lang === 'vi' ? 'Tiến độ:' : 'Progress:'}{' '}
                <strong>
                  {bankStats.answered}/{bankStats.total}
                </strong>{' '}
                ({progressPct}%)
              </span>
              <span className="quiz-stat-pill is-ok">
                {lang === 'vi' ? 'Đúng' : 'Right'}: {bankStats.correct}
                {bankStats.answered > 0 ? ` (${accuracyPct}%)` : ''}
              </span>
              <span className="quiz-stat-pill is-err">
                {lang === 'vi' ? 'Sai' : 'Wrong'}: {bankStats.wrong}
              </span>
              <span className="quiz-stat-pill">
                {lang === 'vi' ? 'Chưa làm' : 'Left'}: {bankStats.unanswered}
              </span>
            </div>

            <div className="quiz-progress-actions">
              {onLaunchQuickDrill && bankStats.wrong > 0 && (
                <button
                  type="button"
                  className="btn quiz-action-sm"
                  onClick={() => onLaunchQuickDrill('wrong', selectedSet)}
                >
                  <Play size={13} aria-hidden="true" />
                  <span>
                    {lang === 'vi' ? `Luyện ${bankStats.wrong} câu sai` : `Drill ${bankStats.wrong} wrong`}
                  </span>
                </button>
              )}
              {onLaunchQuickDrill && bankStats.bookmarked > 0 && (
                <button
                  type="button"
                  className="btn quiz-action-sm"
                  onClick={() => onLaunchQuickDrill('bookmarked', selectedSet)}
                >
                  <Bookmark size={13} aria-hidden="true" />
                  <span>
                    {lang === 'vi' ? `Ôn ${bankStats.bookmarked} câu lưu` : `Drill ${bankStats.bookmarked} saved`}
                  </span>
                </button>
              )}
              {confirmReset ? (
                <div className="quiz-inline-confirm">
                  <button
                    type="button"
                    className="btn quiz-action-sm quiz-btn-danger"
                    onClick={() => {
                      onResetScope(selectedSet);
                      resetViewContext();
                    }}
                  >
                    {lang === 'vi' ? 'Xác nhận xóa' : 'Confirm reset'}
                  </button>
                  <button
                    type="button"
                    className="btn quiz-action-sm"
                    onClick={() => setConfirmReset(false)}
                  >
                    {lang === 'vi' ? 'Hủy' : 'Cancel'}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="btn quiz-action-sm"
                  onClick={() => setConfirmReset(true)}
                  disabled={bankStats.answered === 0}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>{lang === 'vi' ? 'Làm lại bộ này' : 'Reset set'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="quiz-progress-bar" aria-hidden="true">
            <div className="quiz-progress-bar__fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {/* Search, Filter & Study Mode Toolbar */}
        <div className="quiz-toolbar">
          <div className="quiz-search-box">
            <Search size={15} aria-hidden="true" style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
            <label htmlFor="quiz-bank-search" className="sr-only">
              {lang === 'vi' ? 'Tìm kiếm câu hỏi' : 'Search questions'}
            </label>
            <input
              id="quiz-bank-search"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                resetViewContext();
              }}
              placeholder={lang === 'vi' ? 'Tìm nhanh từ khóa (TCP, ARP, CIDR, OSPF...)' : 'Filter questions by keyword...'}
            />
          </div>

          <div className="lab-segmented" role="group" aria-label={lang === 'vi' ? 'Lọc trạng thái' : 'Status filter'}>
            {(
              [
                ['all', lang === 'vi' ? 'Tất cả' : 'All'],
                ['unanswered', lang === 'vi' ? `Chưa làm (${bankStats.unanswered})` : `Todo (${bankStats.unanswered})`],
                ['wrong', lang === 'vi' ? `Làm sai (${bankStats.wrong})` : `Wrong (${bankStats.wrong})`],
                ['bookmarked', lang === 'vi' ? `Đã lưu (${bankStats.bookmarked})` : `Saved (${bankStats.bookmarked})`],
              ] as const
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                aria-pressed={statusFilter === val}
                className={statusFilter === val ? 'is-active' : ''}
                onClick={() => {
                  setStatusFilter(val);
                  resetViewContext();
                }}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="quiz-toolbar__modes">
            <div className="lab-segmented" role="group" aria-label={lang === 'vi' ? 'Kiểu hiển thị' : 'View mode'}>
              <button
                type="button"
                aria-pressed={viewMode === 'list'}
                className={viewMode === 'list' ? 'is-active' : ''}
                onClick={() => setViewMode('list')}
              >
                <LayoutList size={14} aria-hidden="true" />
                <span>{lang === 'vi' ? 'Danh sách' : 'List'}</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'focus'}
                className={viewMode === 'focus' ? 'is-active' : ''}
                onClick={() => {
                  setViewMode('focus');
                  setFocusIdx((safePage - 1) * PAGE_SIZE);
                }}
              >
                <SquareStack size={14} aria-hidden="true" />
                <span>{lang === 'vi' ? 'Từng câu' : 'Focus'}</span>
              </button>
            </div>

            <button
              type="button"
              className={`btn quiz-action-sm${studyRevealAll ? ' btn--primary' : ''}`}
              aria-pressed={studyRevealAll}
              onClick={() => setStudyRevealAll((v) => !v)}
              title={
                lang === 'vi'
                  ? 'Bật chế độ ôn nhanh để hiện sẵn đáp án đúng và giải thích'
                  : 'Reveal all correct answers & explanations for quick cramming'
              }
            >
              {studyRevealAll ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
              <span>{studyRevealAll ? (lang === 'vi' ? 'Ẩn đáp án' : 'Hide key') : lang === 'vi' ? 'Ôn nhanh' : 'Show key'}</span>
            </button>
          </div>
        </div>

      </div>
      {bankError ? (
        <div className="quiz-card" role="alert" style={{ textAlign: 'center' }}>
          <p style={{ margin: '0 0 12px', color: 'var(--c-red)' }}>
            {lang === 'vi' ? 'Không thể tải ngân hàng câu hỏi. Vui lòng thử lại.' : 'Failed to load question bank. Please retry.'}
          </p>
          <button type="button" className="btn btn--primary" onClick={onRetryLoad}>
            {lang === 'vi' ? 'Tải lại' : 'Retry'}
          </button>
        </div>
      ) : !bank ? (
        <div className="quiz-card" role="status" style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
          {lang === 'vi' ? 'Đang tải ngân hàng 408 câu hỏi...' : 'Loading 408-question bank...'}
        </div>
      ) : bankFiltered.length === 0 ? (
        <div className="quiz-card" style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
          <p style={{ margin: '0 0 12px' }}>
            {lang === 'vi'
              ? 'Không có câu hỏi nào khớp với bộ lọc hiện tại.'
              : 'No questions match the current filter.'}
          </p>
          {(statusFilter !== 'all' || searchQuery.trim() !== '') && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setStatusFilter('all');
                setSearchQuery('');
                resetViewContext();
              }}
            >
              {lang === 'vi' ? 'Hiển thị lại tất cả câu trong bộ này' : 'Reset filters'}
            </button>
          )}
        </div>
      ) : viewMode === 'focus' && focusQuestion ? (
        <div className="quiz-focus-wrap">
          {renderCard(focusQuestion, safeFocusIdx + 1, true)}
        </div>
      ) : (
        <>
          {pageItems.map((q, idx) => renderCard(q, (safePage - 1) * PAGE_SIZE + idx + 1, false))}

          {totalPages > 1 && (
            <nav className="quiz-pagination" aria-label={lang === 'vi' ? 'Phân trang' : 'Pagination'}>
              <button
                type="button"
                className="btn"
                disabled={safePage <= 1}
                onClick={() => {
                  setPage(Math.max(1, safePage - 1));
                  scrollToQuizSection('#quiz-panel-bank article');
                }}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>{lang === 'vi' ? 'Trang trước' : 'Previous'}</span>
              </button>

              <div className="quiz-page-pills tabular" role="group" aria-label={lang === 'vi' ? 'Chọn trang' : 'Select page'}>
                {visiblePageNums.map((num, idx) => {
                  const prevNum = visiblePageNums[idx - 1];
                  const hasGap = prevNum !== undefined && num - prevNum > 1;
                  return (
                    <span key={num} className="quiz-page-pills__item">
                      {hasGap && <span className="quiz-page-ellipsis" aria-hidden="true">…</span>}
                      <button
                        type="button"
                        aria-current={num === safePage ? 'page' : undefined}
                        className={`quiz-page-btn${num === safePage ? ' is-active' : ''}`}
                        onClick={() => {
                          setPage(num);
                          scrollToQuizSection('#quiz-panel-bank article');
                        }}
                      >
                        {num}
                      </button>
                    </span>
                  );
                })}
              </div>

              <button
                type="button"
                className="btn btn--primary"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage(Math.min(totalPages, safePage + 1));
                  scrollToQuizSection('#quiz-panel-bank article');
                }}
              >
                <span>{lang === 'vi' ? 'Trang sau' : 'Next'}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
