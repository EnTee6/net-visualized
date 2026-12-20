import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import type { Lang } from '../types/course';
import { BilingualPractice } from './exercises/BilingualPractice';
import { ExamBuilder, type ExamLaunchConfig } from './exercises/ExamBuilder';
import { ExamRunner } from './exercises/ExamRunner';
import { PracticeBank } from './exercises/PracticeBank';
import {
  type ExamAttemptRecord,
  type ExamReviewFilter,
  EXAM_SESSION_KEY,
  getBankAnswersKey,
  getBankBookmarksKey,
  loadExamHistory,
  loadExamSession,
  loadQuizLang,
  loadRecord,
  loadStringSet,
  type PersistedExamSession,
  prepareExamQuestions,
  type PtitQuestion,
  QUIZ_TABS,
  type QuizTab,
  saveExamHistory,
  saveQuizLang,
  saveRecord,
  saveStringSet,
  type ShuffledExamQuestion,
} from './exercises/quizUtils';

export type { PtitQuestion } from './exercises/quizUtils';

export function ExercisesView({ lang }: { lang: Lang }) {
  const savedExam = useMemo(() => loadExamSession(), []);
  const [quizLang, setQuizLang] = useState<Lang>(() => savedExam?.quizLang ?? loadQuizLang(lang));
  const [prevGlobalLang, setPrevGlobalLang] = useState<Lang>(lang);
  const [tab, setTab] = useState<QuizTab>(() => (savedExam ? 'mock' : 'bank'));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Full English immersion when quizLang === 'en'
  const effectiveLang: Lang = quizLang === 'en' ? 'en' : lang;

  // Lazy-loaded 408-question bank (VI or EN chunk) with retry
  const [bank, setBank] = useState<PtitQuestion[] | null>(null);
  const [bankError, setBankError] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);

  // Per-language persisted bank progress & exam history
  const [bankAnswers, setBankAnswers] = useState<Record<string, number>>(() =>
    loadRecord(getBankAnswersKey(savedExam?.quizLang ?? loadQuizLang(lang))),
  );
  const [bookmarks, setBookmarks] = useState<Set<string>>(() =>
    loadStringSet(getBankBookmarksKey(savedExam?.quizLang ?? loadQuizLang(lang))),
  );
  const [examHistory, setExamHistory] = useState<ExamAttemptRecord[]>(() =>
    loadExamHistory(savedExam?.quizLang ?? loadQuizLang(lang)),
  );

  // Active Mock Exam session (persisted across tab switches in sessionStorage)
  const [examQuestions, setExamQuestions] = useState<ShuffledExamQuestion[] | null>(() => savedExam?.questions ?? null);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>(() => savedExam?.answers ?? {});
  const [examFlags, setExamFlags] = useState<Set<string>>(() => new Set(savedExam?.flags ?? []));
  const [examIndex, setExamIndex] = useState<number>(() => savedExam?.index ?? 0);
  const [examMode, setExamMode] = useState<'exam' | 'practice'>(() => savedExam?.mode ?? 'exam');
  const [examDeadline, setExamDeadline] = useState<number | null>(() => savedExam?.deadline ?? null);
  const [examStartedAt, setExamStartedAt] = useState<number>(() => savedExam?.startedAt ?? Date.now());
  const [examFinishedAt, setExamFinishedAt] = useState<number | null>(() => savedExam?.finishedAt ?? null);
  const [examTitle, setExamTitle] = useState<string | undefined>(() => savedExam?.title);
  const [examSubmitted, setExamSubmitted] = useState<boolean>(() => {
    if (!savedExam) return false;
    if (savedExam.submitted) return true;
    return savedExam.deadline !== null && Date.now() >= savedExam.deadline;
  });
  const [examReviewFilter, setExamReviewFilter] = useState<ExamReviewFilter>(
    () => savedExam?.reviewFilter ?? 'all',
  );
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const recordedAttemptRef = useRef<boolean>(Boolean(savedExam?.submitted && savedExam.finishedAt));
  const examInProgress = Boolean(examQuestions && !examSubmitted);

  const applyQuizLang = useCallback(
    (nextLang: Lang) => {
      if (nextLang === quizLang || examInProgress) return;
      setQuizLang(nextLang);
      saveQuizLang(nextLang);
      setBank(null);
      setBankError(false);
      setBankAnswers(loadRecord(getBankAnswersKey(nextLang)));
      setBookmarks(loadStringSet(getBankBookmarksKey(nextLang)));
      setExamHistory(loadExamHistory(nextLang));
      if (examQuestions && examSubmitted) {
        setExamQuestions(null);
        setExamDeadline(null);
        setExamFinishedAt(null);
        setExamReviewFilter('all');
        setExamTitle(undefined);
        recordedAttemptRef.current = false;
      }
    },
    [quizLang, examInProgress, examQuestions, examSubmitted],
  );

  // Sync quiz language during render when user flips the top-bar global VI/EN toggle
  if (prevGlobalLang !== lang) {
    setPrevGlobalLang(lang);
    if (!examInProgress && quizLang !== lang) {
      setQuizLang(lang);
      saveQuizLang(lang);
      setBank(null);
      setBankError(false);
      setBankAnswers(loadRecord(getBankAnswersKey(lang)));
      setBookmarks(loadStringSet(getBankBookmarksKey(lang)));
      setExamHistory(loadExamHistory(lang));
      if (examQuestions && examSubmitted) {
        setExamQuestions(null);
        setExamDeadline(null);
        setExamFinishedAt(null);
        setExamReviewFilter('all');
        setExamTitle(undefined);
      }
    }
  }

  // Lazy-load 408-question bank matching quizLang ('vi' or 'en')
  useEffect(() => {
    let alive = true;
    const loader =
      quizLang === 'en'
        ? import('../data/ptitQuizBank.en.json')
        : import('../data/ptitQuizBank.json');
    loader
      .then((mod) => {
        if (alive) {
          setBank(mod.default as PtitQuestion[]);
          setBankError(false);
        }
      })
      .catch(() => {
        if (alive) setBankError(true);
      });
    return () => {
      alive = false;
    };
  }, [quizLang, reloadNonce]);

  // Persist active Mock Exam session
  useEffect(() => {
    try {
      if (!examQuestions) {
        sessionStorage.removeItem(EXAM_SESSION_KEY);
        return;
      }
      const payload: PersistedExamSession = {
        questions: examQuestions,
        answers: examAnswers,
        flags: [...examFlags],
        index: examIndex,
        submitted: examSubmitted,
        reviewFilter: examReviewFilter,
        mode: examMode,
        quizLang,
        startedAt: examStartedAt,
        finishedAt: examFinishedAt,
        deadline: examDeadline,
        title: examTitle,
      };
      sessionStorage.setItem(EXAM_SESSION_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [
    examQuestions,
    examAnswers,
    examFlags,
    examIndex,
    examSubmitted,
    examReviewFilter,
    examMode,
    quizLang,
    examStartedAt,
    examFinishedAt,
    examDeadline,
    examTitle,
  ]);

  const recordExamSubmission = useCallback(
    (
      questions: ShuffledExamQuestion[],
      answers: Record<string, number>,
      startedAt: number,
      mode: 'exam' | 'practice',
      attemptLang: Lang,
    ) => {
      if (recordedAttemptRef.current || questions.length === 0) return;
      recordedAttemptRef.current = true;
      const finished = Math.min(Date.now(), examDeadline ?? Infinity);
      setExamFinishedAt(finished);
      let correct = 0;
      let wrong = 0;
      let skipped = 0;
      const chapterSet = new Set<number>();
      for (const q of questions) {
        chapterSet.add(q.chapterId);
        const a = answers[q.id];
        if (a === undefined) skipped++;
        else if (a === q.displayCorrectIndex) correct++;
        else wrong++;
      }
      const score10 = Number(((correct / questions.length) * 10).toFixed(2));
      const record: ExamAttemptRecord = {
        id: `${finished}-${questions.length}`,
        timestamp: finished,
        mode,
        total: questions.length,
        correct,
        wrong,
        skipped,
        score10,
        durationSec: Math.max(1, Math.round((finished - startedAt) / 1000)),
        chapters: [...chapterSet].sort((a, b) => a - b),
      };
      setExamHistory((prev) => {
        const next = [record, ...prev].slice(0, 8);
        saveExamHistory(next, attemptLang);
        return next;
      });
    },
    [examDeadline],
  );

  const handleSubmitExam = useCallback(() => {
    if (!examQuestions || examSubmitted) return;
    setExamSubmitted(true);
    setExamReviewFilter('all');
    recordExamSubmission(examQuestions, examAnswers, examStartedAt, examMode, quizLang);
  }, [examQuestions, examSubmitted, examAnswers, examStartedAt, examMode, quizLang, recordExamSubmission]);

  // Deadline-based wall-clock timer
  useEffect(() => {
    if (!examQuestions || examDeadline === null || recordedAttemptRef.current) return;
    const syncClock = () => {
      const now = Date.now();
      setNowMs(now);
      if (now >= examDeadline) {
        setExamSubmitted(true);
        setExamReviewFilter('all');
        recordExamSubmission(examQuestions, examAnswers, examStartedAt, examMode, quizLang);
      }
    };
    syncClock();
    if (examSubmitted) return;
    const intervalId = window.setInterval(syncClock, 500);
    const onVis = () => {
      if (document.visibilityState === 'visible') syncClock();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [examQuestions, examSubmitted, examDeadline, examAnswers, examStartedAt, examMode, quizLang, recordExamSubmission]);

  const secondsLeft =
    examDeadline === null ? null : Math.max(0, Math.ceil((examDeadline - nowMs) / 1000));

  const answerBankQuestion = useCallback(
    (id: string, optionIdx: number) => {
      setBankAnswers((prev) => {
        const next = { ...prev, [id]: optionIdx };
        saveRecord(getBankAnswersKey(quizLang), next);
        return next;
      });
    },
    [quizLang],
  );

  const toggleBookmark = useCallback(
    (id: string) => {
      setBookmarks((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        saveStringSet(getBankBookmarksKey(quizLang), next);
        return next;
      });
    },
    [quizLang],
  );

  const resetBankScope = useCallback(
    (setId: number) => {
      if (!bank) return;
      setBankAnswers((prev) => {
        const next = { ...prev };
        for (const q of bank) {
          if (setId === 0 || q.chapterId === setId) {
            delete next[q.id];
          }
        }
        saveRecord(getBankAnswersKey(quizLang), next);
        return next;
      });
    },
    [bank, quizLang],
  );

  const launchSession = useCallback(
    (prepared: ShuffledExamQuestion[], mode: 'exam' | 'practice', minutes: number, title?: string) => {
      if (prepared.length === 0) return;
      const now = Date.now();
      recordedAttemptRef.current = false;
      setNowMs(now);
      setExamQuestions(prepared);
      setExamAnswers({});
      setExamFlags(new Set());
      setExamIndex(0);
      setExamMode(mode);
      setExamStartedAt(now);
      setExamFinishedAt(null);
      setExamSubmitted(false);
      setExamReviewFilter('all');
      setExamTitle(title);
      setExamDeadline(mode === 'exam' && minutes > 0 ? now + minutes * 60_000 : null);
      setTab('mock');
    },
    [],
  );

  const handleStartExam = useCallback(
    (config: ExamLaunchConfig) => {
      if (!bank) return;
      const pool = bank.filter((q) => {
        if (!config.chapters.includes(q.chapterId)) return false;
        const ans = bankAnswers[q.id];
        if (config.source === 'unanswered') return ans === undefined;
        if (config.source === 'wrong') return ans !== undefined && ans !== q.correctIndex;
        if (config.source === 'bookmarked') return bookmarks.has(q.id);
        return true;
      });
      if (pool.length === 0) return;
      const prepared = prepareExamQuestions(pool, config.count, config.shuffleQ, config.shuffleOpt);
      launchSession(prepared, config.mode, config.minutes, config.title);
    },
    [bank, bankAnswers, bookmarks, launchSession],
  );

  const handleLaunchQuickDrill = useCallback(
    (source: 'wrong' | 'bookmarked', setId: number) => {
      if (!bank) return;
      const chapters = setId === 0 ? [1, 2, 3, 4, 5, 6] : [setId];
      const pool = bank.filter((q) => {
        if (!chapters.includes(q.chapterId)) return false;
        if (source === 'wrong') {
          const ans = bankAnswers[q.id];
          return ans !== undefined && ans !== q.correctIndex;
        }
        return bookmarks.has(q.id);
      });
      if (pool.length === 0) return;
      const prepared = prepareExamQuestions(pool, pool.length, true, true);
      const title =
        source === 'wrong'
          ? effectiveLang === 'vi'
            ? `Ôn câu làm sai (${prepared.length} câu)`
            : `Wrong Answers Drill (${prepared.length})`
          : effectiveLang === 'vi'
            ? `Ôn câu đã lưu (${prepared.length} câu)`
            : `Saved Questions Drill (${prepared.length})`;
      launchSession(prepared, 'practice', 0, title);
    },
    [bank, bankAnswers, bookmarks, effectiveLang, launchSession],
  );

  const handleRetryMissed = useCallback(
    (missed: ShuffledExamQuestion[]) => {
      if (missed.length === 0) return;
      const prepared = prepareExamQuestions(missed, missed.length, true, true);
      const title =
        effectiveLang === 'vi'
          ? `Làm lại câu sai & bỏ trống (${prepared.length} câu)`
          : `Retry Missed (${prepared.length} Q)`;
      launchSession(prepared, 'practice', 0, title);
    },
    [effectiveLang, launchSession],
  );

  const exitExam = useCallback(() => {
    setExamQuestions(null);
    setExamDeadline(null);
    setExamFinishedAt(null);
    setExamReviewFilter('all');
    setExamTitle(undefined);
    recordedAttemptRef.current = false;
  }, []);

  const handleClearHistory = useCallback(() => {
    setExamHistory([]);
    saveExamHistory([], quizLang);
  }, [quizLang]);

  const handleRetryLoad = useCallback(() => {
    setBankError(false);
    setReloadNonce((n) => n + 1);
  }, []);

  const handleModeTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (idx + 1) % QUIZ_TABS.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + QUIZ_TABS.length) % QUIZ_TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = QUIZ_TABS.length - 1;
    if (next !== null) {
      e.preventDefault();
      setTab(QUIZ_TABS[next]);
      tabRefs.current[next]?.focus();
    }
  };

  const tabLabels: Record<QuizTab, string> = {
    bank: effectiveLang === 'vi' ? 'Ngân hàng 408 câu' : '408-Q Bank',
    mock: examQuestions && examSubmitted
      ? effectiveLang === 'vi' ? 'Kết quả' : 'Results'
      : examQuestions
      ? effectiveLang === 'vi'
        ? 'Đang thi thử •'
        : 'Exam Active •'
      : effectiveLang === 'vi'
        ? 'Tạo đề Thi thử'
        : 'Mock Exam',
    bilingual: effectiveLang === 'vi' ? '20 câu Song ngữ' : '20 Kurose-Ross',
  };

  const langSwitchTitle = examInProgress
    ? effectiveLang === 'vi'
      ? 'Hãy nộp hoặc thoát bài thi hiện tại trước khi đổi ngôn ngữ đề'
      : 'Submit or exit the active exam before switching bank language'
    : undefined;

  return (
    <main className="full-page">
      <div className="page-head">
        <div>
          <h1>
            {effectiveLang === 'vi'
              ? 'Ngân hàng Trắc nghiệm Mạng Máy Tính (408 câu PTIT)'
              : 'Computer Networking Exam Bank (408 Full English Edition)'}
          </h1>
          <p>
            {effectiveLang === 'vi'
              ? 'Ôn trọn bộ 408 câu hỏi INT1336 (Chế độ danh sách, Từng câu tập trung, Ôn nhanh hiện đáp án) và tạo đề thi thử bấm giờ có phân tích điểm theo chương.'
              : 'Full English practice & timed mock exams across all 408 INT1336 questions (Chapters 1–5 + Sample Exam), tailored for international students and English-medium exams.'}
          </p>
        </div>

        <div className="quiz-head-controls">
          <div
            className="lab-segmented quiz-lang-switch"
            role="group"
            aria-label={effectiveLang === 'vi' ? 'Ngôn ngữ ngân hàng câu hỏi' : 'Question bank language'}
            title={langSwitchTitle}
          >
            <button
              type="button"
              aria-pressed={quizLang === 'vi'}
              disabled={examInProgress && quizLang !== 'vi'}
              className={quizLang === 'vi' ? 'is-active' : ''}
              onClick={() => applyQuizLang('vi')}
            >
              <span>Tiếng Việt (408)</span>
            </button>
            <button
              type="button"
              aria-pressed={quizLang === 'en'}
              disabled={examInProgress && quizLang !== 'en'}
              className={quizLang === 'en' ? 'is-active' : ''}
              onClick={() => applyQuizLang('en')}
            >
              <Globe size={13} aria-hidden="true" />
              <span>Full English (408)</span>
            </button>
          </div>

          <div className="lab-segmented" role="tablist" aria-label={effectiveLang === 'vi' ? 'Chế độ trắc nghiệm' : 'Quiz modes'}>
            {QUIZ_TABS.map((t, idx) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  id={`quiz-tab-${t}`}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`quiz-panel-${t}`}
                  tabIndex={active ? 0 : -1}
                  className={active ? 'is-active' : ''}
                  onClick={() => setTab(t)}
                  onKeyDown={(e) => handleModeTabKeyDown(e, idx)}
                >
                  {tabLabels[t]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {quizLang === 'en' && (
        <div className="quiz-en-banner" role="status">
          <div className="quiz-en-banner__text">
            <Globe size={15} aria-hidden="true" />
            <span>
              <strong>Full English Practice Mode</strong> — All 408 questions, mock exams, timer alerts, and progress tracking are running in English (saved separately from Vietnamese progress).
            </span>
          </div>
          {!examInProgress && (
            <button type="button" className="btn quiz-action-sm" onClick={() => applyQuizLang('vi')}>
              Switch to Tiếng Việt
            </button>
          )}
        </div>
      )}

      {tab === 'bank' && (
        <PracticeBank
          key={`bank-${quizLang}`}
          lang={effectiveLang}
          bank={bank}
          bankError={bankError}
          bankAnswers={bankAnswers}
          bookmarks={bookmarks}
          onRetryLoad={handleRetryLoad}
          onAnswer={answerBankQuestion}
          onToggleBookmark={toggleBookmark}
          onResetScope={resetBankScope}
          onLaunchQuickDrill={examInProgress ? undefined : handleLaunchQuickDrill}
        />
      )}

      {tab === 'mock' && (
        <div id="quiz-panel-mock" role="tabpanel" aria-labelledby="quiz-tab-mock">
          {!examQuestions ? (
            <ExamBuilder
              key={`builder-${quizLang}`}
              lang={effectiveLang}
              bank={bank}
              bankError={bankError}
              bankAnswers={bankAnswers}
              bookmarks={bookmarks}
              history={examHistory}
              onRetryLoad={handleRetryLoad}
              onStartExam={handleStartExam}
              onClearHistory={handleClearHistory}
            />
          ) : (
            <ExamRunner
              key={examStartedAt}
              lang={effectiveLang}
              questions={examQuestions}
              answers={examAnswers}
              flags={examFlags}
              index={examIndex}
              mode={examMode}
              submitted={examSubmitted}
              reviewFilter={examReviewFilter}
              secondsLeft={secondsLeft}
              startedAt={examStartedAt}
              finishedAt={examFinishedAt}
              title={examTitle}
              bookmarks={bookmarks}
              onSelectAnswer={(qid, oi) => {
                setExamAnswers((prev) => ({ ...prev, [qid]: oi }));
              }}
              onToggleFlag={(qid) => {
                setExamFlags((prev) => {
                  const next = new Set(prev);
                  if (next.has(qid)) next.delete(qid);
                  else next.add(qid);
                  return next;
                });
              }}
              onToggleBookmark={toggleBookmark}
              onNavigate={setExamIndex}
              onReviewFilterChange={setExamReviewFilter}
              onSubmit={handleSubmitExam}
              onRetryMissed={handleRetryMissed}
              onExit={exitExam}
            />
          )}
        </div>
      )}

      {tab === 'bilingual' && <BilingualPractice lang={effectiveLang} />}
    </main>
  );
}
