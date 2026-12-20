export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredTheme(): ResolvedTheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function getResolvedTheme(): ResolvedTheme {
  return getStoredTheme() ?? getSystemTheme();
}

export function applyThemeToDocument(stored: ResolvedTheme | null): ResolvedTheme {
  const resolved = stored ?? getSystemTheme();
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored ?? 'light dark';
  }
  document.documentElement.dataset.theme = resolved;
  return resolved;
}

export function toggleThemePreference(current: ResolvedTheme = getResolvedTheme()): ResolvedTheme {
  const target: ResolvedTheme = current === 'dark' ? 'light' : 'dark';
  const system = getSystemTheme();

  try {
    if (target === system) {
      localStorage.removeItem(STORAGE_KEY);
      return applyThemeToDocument(null);
    }
    localStorage.setItem(STORAGE_KEY, target);
    return applyThemeToDocument(target);
  } catch {
    return applyThemeToDocument(target);
  }
}
