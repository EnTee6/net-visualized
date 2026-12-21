import { CheckCircle2, ChevronDown, ChevronRight, Circle, X, Globe, PanelsTopLeft, ArrowLeftRight, Route, Network } from 'lucide-react';
import { useId, useLayoutEffect, useRef } from 'react';
import { CHAPTERS } from '../data/chapters';
import { getLessonsByChapter, LESSONS } from '../data/lessons';
import type { Lang, SceneId } from '../types/course';

interface SidebarContentProps {
  lang: Lang;
  currentSlug: SceneId;
  completedSlugs: Set<string>;
  openChapterId: number;
  onToggleChapter: (chapterId: number) => void;
  onSelectLesson: (slug: SceneId) => void;
  onCloseDrawer?: () => void;
}

export function SidebarContent({
  lang,
  currentSlug,
  completedSlugs,
  openChapterId,
  onToggleChapter,
  onSelectLesson,
  onCloseDrawer,
}: SidebarContentProps) {
  const completedCount = completedSlugs.size;
  const progressId = useId();
  const listRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list?.clientHeight) return;
    const active = list.querySelector('.lesson-item-btn.is-active');
    const expanded = list.querySelector('[aria-expanded="true"]');
    (active ?? expanded)?.scrollIntoView({ block: 'nearest' });
  }, [currentSlug, openChapterId, lang]);
  const totalCount = LESSONS.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <>
      <div className="sidebar__header">
        <span>
          {lang === 'vi' ? 'Khóa học' : 'Course'} ·{' '}
          <span className="sidebar__count tabular">
            {totalCount} {lang === 'vi' ? 'bài' : 'lessons'}
          </span>
        </span>
        {onCloseDrawer && (
          <button
            type="button"
            className="icon-btn"
            style={{ minWidth: 44, height: 44, padding: 0 }}
            onClick={onCloseDrawer}
            aria-label={lang === 'vi' ? 'Đóng mục lục' : 'Close menu'}
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      <nav ref={listRef} className="sidebar__list" aria-label={lang === 'vi' ? 'Mục lục 5 chương' : 'Course curriculum'}>
        {CHAPTERS.map((chapter) => {
          const ChapterIcon = [Globe, PanelsTopLeft, ArrowLeftRight, Route, Network][chapter.id - 1];
            const chapterLessons = getLessonsByChapter(chapter.id);
          const doneInChapter = chapterLessons.filter((l) => completedSlugs.has(l.slug)).length;
          const isOpen = openChapterId === chapter.id;

          return (
            <div key={chapter.id} className="chapter-group">
              <button
                type="button"
                className="chapter-btn"
                aria-expanded={isOpen}
                onClick={() => onToggleChapter(chapter.id)}
              >
                <span className="chapter-btn__left">
                  <ChapterIcon size={16} aria-hidden="true" />
                  <span className="chapter-code">{chapter.code}</span>
                  <span className="chapter-title">{chapter.title[lang]}</span>
                </span>
                <span className="chapter-meta tabular">
                  <span>
                    {doneInChapter}/{chapterLessons.length}
                  </span>
                  {isOpen ? (
                    <ChevronDown size={15} aria-hidden="true" />
                  ) : (
                    <ChevronRight size={15} aria-hidden="true" />
                  )}
                </span>
              </button>

              {isOpen && (
                <ul className="lesson-list">
                  {chapterLessons.map((lesson) => {
                    const active = lesson.slug === currentSlug;
                    const done = completedSlugs.has(lesson.slug);
                    return (
                      <li key={lesson.slug}>
                        <button
                          type="button"
                          className={`lesson-item-btn${active ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => onSelectLesson(lesson.slug)}
                        >
                          <span className="lesson-item__status" aria-hidden="true">
                            {done ? <CheckCircle2 size={14} /> : <Circle size={13} />}
                          </span>
                          <span>
                            {lesson.title[lang]}
                            {done && (
                              <span className="sr-only">
                                {lang === 'vi' ? ' (Đã hoàn thành)' : ' (Completed)'}
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="sidebar__footer">
        <div className="progress-row tabular">
          <span id={progressId}>{lang === 'vi' ? 'Tiến độ học' : 'Progress'}</span>
          <strong>
            {completedCount} / {totalCount} ({pct}%)
          </strong>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-labelledby={progressId}
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </>
  );
}
