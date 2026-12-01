import { useEffect, useId, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const optionsId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !switcherRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const selectLanguage = (nextLanguage: 'fr' | 'ar') => {
    setLanguage(nextLanguage);
    setIsOpen(false);
  };

  return (
    <div className="language-switcher" ref={switcherRef}>
      <button
        ref={triggerRef}
        className="language-switcher-trigger"
        type="button"
        aria-label={t('Langue')}
        aria-expanded={isOpen}
        aria-controls={optionsId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Globe size={22} strokeWidth={1.8} aria-hidden="true" />
      </button>
      {isOpen && <div className="language-switcher-options" id={optionsId}>
        <button type="button" aria-label={t('Choisir le français')} aria-pressed={language === 'fr'} onClick={() => selectLanguage('fr')}>Français</button>
        <button type="button" aria-label={t('Choisir l’arabe')} aria-pressed={language === 'ar'} onClick={() => selectLanguage('ar')}>العربية</button>
      </div>}
    </div>
  );
}
