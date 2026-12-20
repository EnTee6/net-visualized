import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS } from './data/chapters';
import { getLessonBySlug, LESSONS } from './data/lessons';
import { BottomBar } from './components/BottomBar';
import { ExercisesView } from './components/ExercisesView';
import { Header } from './components/Header';
import { IsometricStage } from './components/IsometricStage';
import { PlaygroundView } from './components/PlaygroundView';
import { ReferenceView } from './components/ReferenceView';
import { SearchDialog } from './components/SearchDialog';
import { SidebarContent } from './components/Sidebar';
import { StepCard } from './components/StepCard';
import type { AppMode, Lang, SceneId } from './types/course';
import {
  applyThemeToDocument,
  getResolvedTheme,
  getStoredTheme,
  toggleThemePreference,
  type ResolvedTheme,
} from './utils/theme';

const PROGRESS_KEY = 'net-visualized-completed-v1';
const LAST_ROUTE_KEY = 'net-visualized-last-route-v1';
const LANG_KEY = 'net-visualized-lang-v1';

interface ParsedRoute {
  mode: AppMode;
  slug: SceneId;
  stepIndex: number;
}

function parseHashRoute(): ParsedRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const fallbackSlug = LESSONS[0].slug;

  if (!raw) {
    try {
      const saved = localStorage.getItem(LAST_ROUTE_KEY);
      if (saved) {
        const [savedSlug, savedStep] = saved.split('/');
        const lesson = getLessonBySlug(savedSlug);
        if (lesson) {
          const idx = Math.max(0, Math.min(lesson.steps.length - 1, Math.floor(Number(savedStep) || 1) - 1));
          return { mode: 'tutorials', slug: lesson.slug, stepIndex: idx };
        }
      }
    } catch {
      // ignore storage errors
    }
    return { mode: 'tutorials', slug: fallbackSlug, stepIndex: 0 };
  }

  const [seg1, seg2] = raw.split('/');
  if (seg1 === 'playground' || seg1 === 'exercises' || seg1 === 'reference') {
    return { mode: seg1, slug: fallbackSlug, stepIndex: 0 };
  }

  const lesson = getLessonBySlug(seg1);
  if (lesson) {
    const idx = Math.max(0, Math.min(lesson.steps.length - 1, Math.floor(Number(seg2) || 1) - 1));
    return { mode: 'tutorials', slug: lesson.slug, stepIndex: idx };
  }

  return { mode: 'tutorials', slug: fallbackSlug, stepIndex: 0 };
}

function loadCompleted(): Set<string> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((v): v is string => typeof v === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function loadLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'vi';
  } catch {
    return 'vi';
  }
}

export function App() {
  const initial = useMemo(() => parseHashRoute(), []);
  const [mode, setMode] = useState<AppMode>(initial.mode);
  const [currentSlug, setCurrentSlug] = useState<SceneId>(initial.slug);
  const [stepIndex, setStepIndex] = useState<number>(initial.stepIndex);
  const [maxReachedByLesson, setMaxReachedByLesson] = useState<Record<string, number>>({
    [initial.slug]: initial.stepIndex,
  });
  const [completedSlugs, setCompletedSlugs] = useState<Set<string>>(() => {
    const completed = loadCompleted();
    const firstLesson = getLessonBySlug(initial.slug);
    if (initial.mode === 'tutorials' && firstLesson && initial.stepIndex === firstLesson.steps.length - 1) {
      completed.add(initial.slug);
    }
    return completed;
  });
  const [lang, setLang] = useState<Lang>(() => loadLang());
  const [theme, setTheme] = useState<ResolvedTheme>(() => getResolvedTheme());
  const [searchOpen, setSearchOpen] = useState(false);

  const lesson = useMemo(
    () => getLessonBySlug(currentSlug) ?? LESSONS[0],
    [currentSlug],
  );
  const [openChapterId, setOpenChapterId] = useState<number>(lesson.chapterId);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    stageRef.current?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [mode, currentSlug, stepIndex]);

  const chapter = useMemo(
    () => CHAPTERS.find((c) => c.id === lesson.chapterId) ?? CHAPTERS[0],
    [lesson.chapterId],
  );

  // Keep <html lang> synced
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === 'vi'
      ? 'Net Visualized — Mạng Máy Tính Trực Quan'
      : 'Net Visualized — Computer Networking Concepts';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Auto-close mobile drawer if viewport expands to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const onResize = (e: MediaQueryListEvent) => {
      if (e.matches && drawerRef.current?.open) {
        drawerRef.current.close();
      }
    };
    mq.addEventListener('change', onResize);
    return () => mq.removeEventListener('change', onResize);
  }, []);

  // Keep theme synced across OS changes & browser tabs
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setTheme(applyThemeToDocument(getStoredTheme()));
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme' || e.key === null) sync();
    };
    mq.addEventListener('change', sync);
    window.addEventListener('storage', onStorage);
    return () => {
      mq.removeEventListener('change', sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const recordProgress = useCallback((slug: SceneId, idx: number, totalSteps: number) => {
    setMaxReachedByLesson((prev) => (prev[slug] ?? -1) >= idx ? prev : { ...prev, [slug]: idx });
    if (idx >= totalSteps - 1) {
      setCompletedSlugs((prev) => {
        if (prev.has(slug)) return prev;
        return new Set(prev).add(slug);
      });
    }
  }, []);

  useEffect(() => {
    if (!completedSlugs.size) return;
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify([...completedSlugs]));
    } catch {
      // Storage may be unavailable.
    }
  }, [completedSlugs]);

  // Sync URL hash and persist last route
  useEffect(() => {
    const nextHash =
      mode === 'tutorials' ? `#/${lesson.slug}/${stepIndex + 1}` : `#/${mode}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
    if (mode === 'tutorials') {
      try {
        localStorage.setItem(LAST_ROUTE_KEY, `${lesson.slug}/${stepIndex + 1}`);
      } catch {
        // ignore
      }
    }
  }, [mode, lesson.slug, stepIndex]);

  // Listen to browser hashchange (back/forward navigation)
  useEffect(() => {
    const onHash = () => {
      drawerRef.current?.close();
      setSearchOpen(false);
      const parsed = parseHashRoute();
      setMode(parsed.mode);
      if (parsed.mode === 'tutorials') {
        setCurrentSlug(parsed.slug);
        setStepIndex(parsed.stepIndex);
        const found = getLessonBySlug(parsed.slug);
        if (found) {
          setOpenChapterId(found.chapterId);
          recordProgress(found.slug, parsed.stepIndex, found.steps.length);
        }
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [recordProgress]);

  const selectStep = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(lesson.steps.length - 1, idx));
      setStepIndex(clamped);
      recordProgress(lesson.slug, clamped, lesson.steps.length);
    },
    [lesson.slug, lesson.steps.length, recordProgress],
  );

  const navigateToLesson = useCallback(
    (slug: SceneId, targetStep = 0) => {
      const target = getLessonBySlug(slug);
      if (!target) return;
      const clamped = Math.max(0, Math.min(target.steps.length - 1, targetStep));
      const hash = '#/' + target.slug + '/' + (clamped + 1);
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      setMode('tutorials');
      setCurrentSlug(target.slug);
      setStepIndex(clamped);
      setOpenChapterId(target.chapterId);
      recordProgress(target.slug, clamped, target.steps.length);
      drawerRef.current?.close();
    },
    [recordProgress],
  );

  const goPrev = useCallback(() => {
    if (stepIndex > 0) {
      selectStep(stepIndex - 1);
      return;
    }
    const idx = LESSONS.findIndex((l) => l.slug === lesson.slug);
    if (idx > 0) {
      const prevLesson = LESSONS[idx - 1];
      navigateToLesson(prevLesson.slug, prevLesson.steps.length - 1);
    }
  }, [stepIndex, lesson.slug, selectStep, navigateToLesson]);

  const goNext = useCallback(() => {
    if (stepIndex < lesson.steps.length - 1) {
      selectStep(stepIndex + 1);
      return;
    }
    const idx = LESSONS.findIndex((l) => l.slug === lesson.slug);
    if (idx >= 0 && idx < LESSONS.length - 1) {
      navigateToLesson(LESSONS[idx + 1].slug, 0);
    }
  }, [stepIndex, lesson.slug, lesson.steps.length, selectStep, navigateToLesson]);

  // Global keyboard shortcuts: Ctrl/Cmd+K for search, Left/Right arrows for steps
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        drawerRef.current?.close();
        if (document.querySelector('dialog[open]')) return;
        setSearchOpen(true);
        return;
      }
      if (
        mode !== 'tutorials' ||
        searchOpen ||
        drawerRef.current?.open ||
        e.defaultPrevented ||
        e.isComposing ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      ) {
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, searchOpen, goNext, goPrev]);

  const currentStep = lesson.steps[stepIndex] ?? lesson.steps[0];
  const maxReached = completedSlugs.has(lesson.slug) ? lesson.steps.length - 1 : maxReachedByLesson[lesson.slug] ?? stepIndex;

  return (
    <div className={`app-shell${mode === 'tutorials' ? ' is-tutorials' : ''}`}>
      <Header
        mode={mode}
        onModeChange={(nextMode) => {
          if (nextMode === mode) return;
          window.location.hash = nextMode === 'tutorials'
            ? '/' + lesson.slug + '/' + (stepIndex + 1)
            : '/' + nextMode;
        }}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'vi' ? 'en' : 'vi'))}
        theme={theme}
        onToggleTheme={() => setTheme(toggleThemePreference(theme))}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenDrawer={() => {
          const drawer = drawerRef.current;
          drawer?.showModal();
          drawer?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' });
        }}
      />

      {mode === 'tutorials' && (
        <div className="workspace">
          <aside className="sidebar">
            <SidebarContent
              lang={lang}
              currentSlug={lesson.slug}
              completedSlugs={completedSlugs}
              openChapterId={openChapterId}
              onToggleChapter={(id) => setOpenChapterId((cur) => (cur === id ? -1 : id))}
              onSelectLesson={(slug) => navigateToLesson(slug, 0)}
            />
          </aside>

          <main className="stage-col" ref={stageRef}>
            <div className="lesson-head">
              <div className="lesson-head__text">
                <h1 className="lesson-title">{lesson.title[lang]}</h1>
                <p className="lesson-summary">{lesson.summary[lang]}</p>
              </div>
              <div className="breadcrumb" aria-label="Breadcrumb">
                <span>{lang === 'vi' ? 'Bài học' : 'Tutorials'}</span>
                <span aria-hidden="true">/</span>
                <span className="breadcrumb__chapter">
                  {chapter.code}. {chapter.title[lang]}
                </span>
              </div>
            </div>

            <IsometricStage key={lesson.slug} sceneId={lesson.slug} stepIndex={stepIndex} lang={lang} />
          </main>

          <StepCard
            lesson={lesson}
            step={currentStep}
            stepIndex={stepIndex}
            maxReachedStep={maxReached}
            lang={lang}
          />

          <BottomBar
            lesson={lesson}
            stepIndex={stepIndex}
            maxReachedStep={maxReached}
            lang={lang}
            onSelectStep={selectStep}
            onPrev={goPrev}
            onNext={goNext}
          />
        </div>
      )}

      {mode === 'playground' && <PlaygroundView lang={lang} />}
      {mode === 'exercises' && <ExercisesView lang={lang} />}
      {mode === 'reference' && <ReferenceView lang={lang} />}

      <SearchDialog
        open={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onSelect={navigateToLesson}
      />

      <dialog
        ref={drawerRef}
        className="drawer-dialog"
        aria-label={lang === 'vi' ? 'Mục lục khóa học' : 'Course navigation drawer'}
        {...({ closedby: 'any' } as Record<string, string>)}
        onClick={(e) => {
          if (e.target === drawerRef.current) drawerRef.current.close();
        }}
      >
        <SidebarContent
          lang={lang}
          currentSlug={lesson.slug}
          completedSlugs={completedSlugs}
          openChapterId={openChapterId}
          onToggleChapter={(id) => setOpenChapterId((cur) => (cur === id ? -1 : id))}
          onSelectLesson={(slug) => navigateToLesson(slug, 0)}
          onCloseDrawer={() => drawerRef.current?.close()}
        />
      </dialog>
    </div>
  );
}

export default App;
