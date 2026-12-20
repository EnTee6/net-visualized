import { useCallback, useMemo, useState } from 'react';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import { QUIZ_QUESTIONS } from '../../data/quiz';
import type { Lang } from '../../types/course';
import { QuestionCard } from './QuestionCard';
import { BI_ANSWERS_KEY, loadRecord, saveRecord } from './quizUtils';

type BiStatusFilter = 'all' | 'unanswered' | 'wrong';

export function BilingualPractice({ lang }: { lang: Lang }) {
  const [biChapter, setBiChapter] = useState<number>(0);
  const [statusFilter, setStatusFilter] = useState<BiStatusFilter>('all');
  const [revealAll, setRevealAll] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>(() => loadRecord(BI_ANSWERS_KEY));
  const [touchedIds, setTouchedIds] = useState<Set<string>>(() => new Set());

  const handleSelect = useCallback((id: string, optionIdx: number) => {
    setTouchedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setAnswers((prev) => {
      const next = { ...prev, [id]: optionIdx };
      saveRecord(BI_ANSWERS_KEY, next);
      return next;
    });
  }, []);

  const resetScope = useCallback(() => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const q of QUIZ_QUESTIONS) {
        if (biChapter === 0 || q.chapterId === biChapter) {
          delete next[q.id];
        }
      }
      saveRecord(BI_ANSWERS_KEY, next);
      return next;
    });
    setTouchedIds(new Set());
    setConfirmReset(false);
  }, [biChapter]);

  const scopeQuestions = useMemo(
    () => (biChapter === 0 ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.chapterId === biChapter)),
    [biChapter],
  );

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of scopeQuestions) {
      const a = answers[q.id];
      if (a !== undefined) {
        answered++;
        if (a === q.correctIndex) correct++;
      }
    }
    return {
      total: scopeQuestions.length,
      answered,
      correct,
      wrong: answered - correct,
      unanswered: scopeQuestions.length - answered,
    };
  }, [scopeQuestions, answers]);

  const filtered = useMemo(() => {
    return scopeQuestions.filter((q) => {
      const a = answers[q.id];
      const keep = touchedIds.has(q.id);
      if (statusFilter === 'unanswered' && a !== undefined && !keep) return false;
      if (statusFilter === 'wrong' && !keep && (a === undefined || a === q.correctIndex)) return false;
      return true;
    });
  }, [scopeQuestions, answers, statusFilter, touchedIds]);

  const progressPct = stats.total > 0 ? Math.round((stats.answered / stats.total) * 100) : 0;

  return (
    <div id="quiz-panel-bilingual" role="tabpanel" aria-labelledby="quiz-tab-bilingual">
      <div className="quiz-filters" role="group" aria-label={lang === 'vi' ? 'Lọc theo chương' : 'Filter by chapter'}>
        <button
          type="button"
          aria-pressed={biChapter === 0}
          className={`lab-tab${biChapter === 0 ? ' is-active' : ''}`}
          onClick={() => {
            setBiChapter(0);
            setTouchedIds(new Set());
            setConfirmReset(false);
          }}
        >
          {lang === 'vi' ? 'Tất cả 5 chương (20)' : 'All 5 chapters (20)'}
        </button>
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            aria-pressed={biChapter === ch.id}
            className={`lab-tab${biChapter === ch.id ? ' is-active' : ''}`}
            onClick={() => {
              setBiChapter(ch.id);
              setTouchedIds(new Set());
              setConfirmReset(false);
            }}
          >
            {ch.code}. {ch.title[lang]}
          </button>
        ))}
      </div>

      <div className="quiz-progress-panel">
        <div className="quiz-progress-panel__top">
          <div className="quiz-progress-stats tabular">
            <span>
              {lang === 'vi' ? 'Tiến độ:' : 'Progress:'}{' '}
              <strong>
                {stats.answered}/{stats.total}
              </strong>{' '}
              ({progressPct}%)
            </span>
            <span className="quiz-stat-pill is-ok">
              {lang === 'vi' ? 'Đúng' : 'Right'}: {stats.correct}
            </span>
            <span className="quiz-stat-pill is-err">
              {lang === 'vi' ? 'Sai' : 'Wrong'}: {stats.wrong}
            </span>
          </div>

          <div className="quiz-progress-actions">
            <div className="lab-segmented" role="group" aria-label={lang === 'vi' ? 'Lọc trạng thái' : 'Status filter'}>
              {(
                [
                  ['all', lang === 'vi' ? 'Tất cả' : 'All'],
                  ['unanswered', lang === 'vi' ? `Chưa làm (${stats.unanswered})` : `Todo (${stats.unanswered})`],
                  ['wrong', lang === 'vi' ? `Sai (${stats.wrong})` : `Wrong (${stats.wrong})`],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={statusFilter === val}
                  className={statusFilter === val ? 'is-active' : ''}
                  onClick={() => {
                    setStatusFilter(val);
                    setTouchedIds(new Set());
                  }}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`btn quiz-action-sm${revealAll ? ' btn--primary' : ''}`}
              aria-pressed={revealAll}
              onClick={() => setRevealAll((v) => !v)}
            >
              {revealAll ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
              <span>{revealAll ? (lang === 'vi' ? 'Ẩn đáp án' : 'Hide key') : lang === 'vi' ? 'Ôn nhanh' : 'Show key'}</span>
            </button>

            {confirmReset ? (
              <div className="quiz-inline-confirm">
                <button type="button" className="btn quiz-action-sm quiz-btn-danger" onClick={resetScope}>
                  {lang === 'vi' ? 'Xác nhận xóa' : 'Confirm'}
                </button>
                <button type="button" className="btn quiz-action-sm" onClick={() => setConfirmReset(false)}>
                  {lang === 'vi' ? 'Hủy' : 'Cancel'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn quiz-action-sm"
                disabled={stats.answered === 0}
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>{lang === 'vi' ? 'Làm lại' : 'Reset'}</span>
              </button>
            )}
          </div>
        </div>
        <div className="quiz-progress-bar" aria-hidden="true">
          <div className="quiz-progress-bar__fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="quiz-card" style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
          {lang === 'vi' ? 'Không có câu hỏi nào khớp bộ lọc hiện tại.' : 'No questions match this filter.'}
        </div>
      ) : (
        filtered.map((q, idx) => {
          const picked = answers[q.id];
          const reveal = picked !== undefined || revealAll;
          const difficultyClass =
            q.difficulty === 'calc' ? 'kind--how' : q.difficulty === 'trap' ? 'kind--problem' : 'kind--concept';
          const difficultyText =
            q.difficulty === 'calc'
              ? lang === 'vi'
                ? 'Tính toán'
                : 'Calculation'
              : q.difficulty === 'trap'
                ? lang === 'vi'
                  ? 'Bẫy đề thi'
                  : 'Exam trap'
                : lang === 'vi'
                  ? 'Cốt lõi'
                  : 'Core';

          return (
            <QuestionCard
              key={q.id}
              lang={lang}
              metaLeft={
                <span>
                  {lang === 'vi' ? `Câu ${idx + 1} · Chương ${q.chapterId}` : `Question ${idx + 1} · Chapter ${q.chapterId}`}
                </span>
              }
              metaRight={<span className={`kind-pill ${difficultyClass}`}>{difficultyText}</span>}
              prompt={q.prompt[lang]}
              options={q.options.map((opt) => opt[lang])}
              imgAltPrefix={`Bilingual Q${idx + 1}`}
              pickedIndex={picked}
              correctIndex={q.correctIndex}
              reveal={reveal}
              explanation={q.explanation[lang]}
              onSelectOption={(oi) => handleSelect(q.id, oi)}
            />
          );
        })
      )}
    </div>
  );
}
