import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { LESSONS } from '../data/lessons';
import { stripAccents } from './exercises/quizUtils';
import type { Lang, SceneId } from '../types/course';

interface SearchDialogProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onSelect: (slug: SceneId, stepIndex: number) => void;
}

interface SearchHit {
  id: string;
  slug: SceneId;
  stepIndex: number;
  chapterCode: string;
  kind: "lesson" | "step" | "mention";
  title: string;
  subtitle: string;
}

function highlight(text: string, query: string) {
  const term = stripAccents(query.trim());
  const index = stripAccents(text).indexOf(term);
  if (!term || index < 0) return text;
  return <>{text.slice(0, index)}<mark>{text.slice(index, index + term.length)}</mark>{text.slice(index + term.length)}</>;
}

export function SearchDialog({ open, lang, onClose, onSelect }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleDialogClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  // Fallback light-dismiss for browsers without native closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const hits = useMemo<SearchHit[]>(() => {
    const q = stripAccents(query.trim()).replace(/\s+/g, ' ');
    const lessonTitles: SearchHit[] = [];
    const stepTitles: SearchHit[] = [];
    const mentions: SearchHit[] = [];
    const matches = (text: string) => stripAccents(text).includes(q);

    for (const lesson of LESSONS) {
      const chap = CHAPTERS.find((c) => c.id === lesson.chapterId);
      const chapterCode = chap ? `${chap.code}` : `0${lesson.chapterId}`;

      const titleMatches = !q || matches(lesson.title.vi) || matches(lesson.title.en);
      const chapterMatches = chap && (matches(chap.title.vi) || matches(chap.title.en));
      if (titleMatches || chapterMatches || matches(lesson.summary.vi) || matches(lesson.summary.en)) {
        const results = titleMatches ? lessonTitles : mentions;
        results.push({
          kind: titleMatches ? "lesson" : "mention",
          id: `search-opt-${lesson.slug}-lesson`,
          slug: lesson.slug,
          stepIndex: 0,
          chapterCode,
          title: lesson.title[lang],
          subtitle: lesson.summary[lang],
        });
      }

      if (!q) continue;
      lesson.steps.forEach((step, idx) => {
        const stepTitleMatches = [step.title.vi, step.title.en, step.shortTitle.vi, step.shortTitle.en].some(matches);
        if (stepTitleMatches || step.paragraphs.some((p) => matches(p.vi) || matches(p.en))) {
          const results = stepTitleMatches ? stepTitles : mentions;
          results.push({
            kind: stepTitleMatches ? "step" : "mention",
            id: `search-opt-${lesson.slug}-step-${idx}`,
            slug: lesson.slug,
            stepIndex: idx,
            chapterCode,
            title: `${lesson.title[lang]} — ${step.shortTitle[lang]}`,
            subtitle: step.title[lang],
          });
        }
      });
    }

    return [...lessonTitles, ...stepTitles, ...mentions];
  }, [query, lang]);

  const safeActiveIndex = hits.length === 0 ? -1 : Math.min(activeIndex, hits.length - 1);

  useEffect(() => {
    if (open && safeActiveIndex >= 0) {
      optionRefs.current[safeActiveIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [open, query, safeActiveIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      dialogRef.current?.close();
      return;
    }
    if (hits.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(hits.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(hits.length - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = hits[safeActiveIndex];
      if (target) {
        onSelect(target.slug, target.stepIndex);
        handleDialogClose();
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-labelledby="search-dialog-title"
      onClose={handleDialogClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <h1 id="search-dialog-title" className="sr-only">
        {lang === 'vi' ? 'Tìm kiếm bài học và giao thức' : 'Search lessons and protocols'}
      </h1>
      <div className="search-dialog__bar">
        <Search size={18} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} aria-hidden="true" />
        <label htmlFor="topic-search-input" className="sr-only">
          {lang === 'vi' ? 'Nhập từ khóa tìm kiếm' : 'Search networking topics'}
        </label>
        <input
          ref={inputRef}
          id="topic-search-input"
          type="search"
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls="search-results-listbox"
          aria-activedescendant={safeActiveIndex >= 0 ? hits[safeActiveIndex]?.id : undefined}
          className="search-dialog__input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder={
            lang === 'vi'
              ? 'Tìm TCP, DNS, CIDR…'
              : 'Search TCP, DNS…'
          }
          autoComplete="off"
        />
        <button
          type="button"
          className="icon-btn"
          style={{ minWidth: 36, height: 36, padding: 0 }}
          onClick={handleDialogClose}
          aria-label={lang === 'vi' ? 'Đóng tìm kiếm' : 'Close search'}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div
        id="search-results-listbox"
        className="search-dialog__results"
        role="listbox"
        aria-label={lang === 'vi' ? 'Kết quả tìm kiếm' : 'Search results'}
      >
        {hits.length === 0 ? (
          <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--ink-muted)' }}>
            {lang === 'vi' ? 'Không tìm thấy chủ đề phù hợp.' : 'No matching topics found.'}
          </div>
        ) : (
          hits.map((hit, idx) => (
            <button
              key={hit.id}
              id={hit.id}
              ref={(el) => {
                optionRefs.current[idx] = el;
              }}
              type="button"
              role="option"
              tabIndex={-1}
              aria-selected={idx === safeActiveIndex}
              className={`search-hit${idx === safeActiveIndex ? ' is-focused' : ''}`}
              onMouseMove={() => setActiveIndex(idx)}
              onClick={() => {
                onSelect(hit.slug, hit.stepIndex);
                handleDialogClose();
              }}
            >
              <div>
                {hit.kind !== hits[idx - 1]?.kind && (
                  <div className="search-section">{hit.kind === 'lesson' ? (lang === 'vi' ? 'Bài học' : 'Lessons')
                    : hit.kind === 'step' ? (lang === 'vi' ? 'Các bước' : 'Steps')
                    : (lang === 'vi' ? 'Nội dung liên quan' : 'Related content')}</div>
                )}
                <div className="search-hit__title">{highlight(hit.title, query)}</div>
                <div className="search-hit__sub">{highlight(hit.subtitle, query)}</div>
              </div>
              <span className="search-hit__chap">Ch.{hit.chapterCode}</span>
            </button>
          ))
        )}
      </div>
    </dialog>
  );
}
