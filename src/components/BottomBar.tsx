import { useEffect, useRef } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import type { Lang, Lesson } from '../types/course';

interface BottomBarProps {
  lesson: Lesson;
  stepIndex: number;
  maxReachedStep: number;
  lang: Lang;
  onSelectStep: (idx: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function BottomBar({
  lesson,
  stepIndex,
  maxReachedStep,
  lang,
  onSelectStep,
  onPrev,
  onNext,
}: BottomBarProps) {
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    pillRefs.current[stepIndex]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    });
  }, [lesson.slug, stepIndex]);

  const isFirstLesson = lesson.lessonNumber === 1;
  const isLastLesson = lesson.lessonNumber === LESSONS.length;
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === lesson.steps.length - 1;

  const nextLabel = isLastStep
    ? isLastLesson
      ? lang === 'vi'
        ? 'Đã hoàn thành'
        : 'Completed'
      : lang === 'vi'
        ? 'Bài kế tiếp'
        : 'Next lesson'
    : lang === 'vi'
      ? 'Tiếp theo'
      : 'Next';

  const handleStepKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const last = lesson.steps.length - 1;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = Math.min(last, idx + 1);
    else if (e.key === 'ArrowLeft') nextIdx = Math.max(0, idx - 1);
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = last;

    if (nextIdx !== null && nextIdx !== idx) {
      e.preventDefault();
      onSelectStep(nextIdx);
      pillRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <footer className="bottom-bar">
      <div className="bar-meta tabular">
        {lang === 'vi'
          ? `Bài ${lesson.lessonNumber} / ${LESSONS.length} · ${lesson.durationMin} phút · ${lesson.title.vi}`
          : `Lesson ${lesson.lessonNumber} of ${LESSONS.length} · ${lesson.durationMin} min · ${lesson.title.en}`}
      </div>

      <div className="step-pills" role="tablist" aria-label={lang === 'vi' ? 'Các bước trong bài' : 'Lesson steps'}>
        {lesson.steps.map((s, idx) => {
          const active = idx === stepIndex;
          const visited = idx <= maxReachedStep && !active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                pillRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              className={`step-pill${active ? ' is-active' : ''}${visited ? ' is-visited' : ''}`}
              onClick={() => onSelectStep(idx)}
              onKeyDown={(e) => handleStepKeyDown(e, idx)}
            >
              <span className="step-pill__num tabular">{idx + 1}</span>
              {active && <span className="step-pill__label">{s.shortTitle[lang]}</span>}
            </button>
          );
        })}
      </div>

      <div className="bar-actions">
        <button
          type="button"
          className="btn"
          disabled={isFirstStep && isFirstLesson}
          onClick={onPrev}
          aria-label={lang === 'vi' ? 'Bước trước' : 'Previous step'}
        >
          <ChevronLeft size={16} aria-hidden="true" />
          <span>{lang === 'vi' ? 'Trước' : 'Previous'}</span>
        </button>

        <button
          type="button"
          className="btn btn--primary"
          aria-label={nextLabel}
          disabled={isLastStep && isLastLesson}
          onClick={onNext}
        >
          <span>{nextLabel}</span>
          {isLastStep && isLastLesson ? <Check size={16} aria-hidden="true" /> : <ChevronRight size={16} aria-hidden="true" />}
        </button>
      </div>
    </footer>
  );
}
