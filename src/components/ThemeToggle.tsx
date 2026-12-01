import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

type ThemeToggleProps = {
  theme: 'light' | 'dark';
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const { t } = useLanguage();
  const label = theme === 'light' ? 'sombre' : 'clair';
  const translatedLabel = theme === 'light' ? t('Thème sombre') : t('Thème clair');

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={t(`Activer le thème ${label}`)}
      title={translatedLabel}
    >
      {theme === 'light' ? <Moon size={18} strokeWidth={1.8} /> : <Sun size={18} strokeWidth={1.8} />}
    </button>
  );
}
