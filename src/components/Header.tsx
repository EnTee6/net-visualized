import {
  BookOpen,
  CheckSquare,
  FileCode2,
  FlaskConical,
  Menu,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import type { AppMode, Lang } from '../types/course';
import type { ResolvedTheme } from '../utils/theme';

interface HeaderProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  lang: Lang;
  onToggleLang: () => void;
  theme: ResolvedTheme;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenDrawer: () => void;
}

export function Header({
  mode,
  onModeChange,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenDrawer,
}: HeaderProps) {
  const tabs: { id: AppMode; label: string; icon: typeof BookOpen }[] = [
    { id: 'tutorials', label: lang === 'vi' ? 'Bài học' : 'Tutorials', icon: BookOpen },
    { id: 'playground', label: lang === 'vi' ? 'Phòng Lab' : 'Playground', icon: FlaskConical },
    { id: 'exercises', label: lang === 'vi' ? 'Trắc nghiệm' : 'Exercises', icon: CheckSquare },
    { id: 'reference', label: lang === 'vi' ? 'Tra cứu' : 'Reference', icon: FileCode2 },
  ];

  return (
    <header className="topbar">
      <div className="topbar__left">
        {mode === 'tutorials' && (
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={onOpenDrawer}
            aria-label={lang === 'vi' ? 'Mở mục lục khóa học' : 'Open course menu'}
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          className="brand-btn"
          onClick={() => onModeChange('tutorials')}
          aria-label="Net Visualized Home"
        >
          <svg className="brand-mark" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <polygon points="18,3 31,10.5 18,18 5,10.5" fill="var(--accent)" />
            <polygon points="5,10.5 18,18 18,33 5,25.5" fill="var(--accent-strong)" opacity="0.88" />
            <polygon points="31,10.5 18,18 18,33 31,25.5" fill="var(--accent-ink)" opacity="0.65" />
            <circle cx="18" cy="10.5" r="2.2" fill="#fff" />
            <circle cx="11.5" cy="21.5" r="1.8" fill="#fff" opacity="0.9" />
            <circle cx="24.5" cy="21.5" r="1.8" fill="#fff" opacity="0.9" />
            <path d="M18 10.5L11.5 21.5M18 10.5L24.5 21.5" stroke="#fff" strokeWidth="1.2" opacity="0.85" />
          </svg>
          <span className="brand-text">
            <span className="brand-title">Net Visualized</span>
            <span className="brand-sub">
              {lang === 'vi' ? 'Mạng Máy Tính Trực Quan' : 'Computer Networking Concepts'}
            </span>
          </span>
        </button>
      </div>

      <nav className="mode-tabs" aria-label={lang === 'vi' ? 'Chế độ học' : 'Learning modes'}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`mode-tab${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onModeChange(tab.id)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="topbar__right">
        <button
          type="button"
          className="search-trigger"
          onClick={onOpenSearch}
          aria-label={lang === 'vi' ? 'Tìm kiếm bài học (Ctrl+K)' : 'Search topics (Ctrl+K)'}
        >
          <span className="search-trigger__left">
            <Search size={15} aria-hidden="true" />
            <span className="search-trigger__label">
              {lang === 'vi' ? 'Tìm chủ đề...' : 'Search topics...'}
            </span>
          </span>
          <kbd className="kbd-hint">Ctrl K</kbd>
        </button>

        <button
          type="button"
          className="icon-btn tabular"
          onClick={onToggleLang}
          aria-label={lang === 'vi' ? 'Chuyển sang Tiếng Anh' : 'Switch to Vietnamese'}
          title={lang === 'vi' ? 'Đổi ngôn ngữ (VI / EN)' : 'Switch language (VI / EN)'}
        >
          {lang.toUpperCase()}
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={
            theme === 'dark'
              ? lang === 'vi'
                ? 'Chuyển sang giao diện sáng'
                : 'Switch to light theme'
              : lang === 'vi'
                ? 'Chuyển sang giao diện tối'
                : 'Switch to dark theme'
          }
        >
          {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
