import { useThemeStore } from '../store/useThemeStore';

export function ThemeToggleButton() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const isDark = theme === 'dark';

  const handleToggle = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      className="btn btn-outline-secondary btn-sm"
      onClick={handleToggle}
      aria-pressed={isDark}
    >
      {isDark ? 'Light theme' : 'Dark theme'}
    </button>
  );
}