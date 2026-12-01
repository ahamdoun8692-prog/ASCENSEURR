import { useId } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

export function SocialLinks() {
  const { t } = useLanguage();
  const instagramGradientId = `instagram-gradient-${useId().replace(/:/g, '')}`;

  return (
    <div style={{ display: 'flex', gap: '12px' }}>
      <a style={{ width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }} href="https://wa.me/212688051514" target="_blank" rel="noopener noreferrer" aria-label={t('WhatsApp : +212 688 051 514')}>
        <svg width="44" height="44" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#25D366" /><path d="M5.2 14.7l.7-2.2a6 6 0 1 1 2.1 2.1l-2.8.8.8-.7Zm2.9-1.6c1.7 1.1 3.3 1.3 4.7.2.4-.3.6-.8.5-1.1-.1-.2-.3-.3-.8-.6-.4-.2-.8-.5-1-.3l-.6.7c-.2.2-.4.2-.7.1a5 5 0 0 1-2.1-1.8c-.2-.3-.1-.5.1-.7l.5-.6c.1-.2 0-.5-.2-.9l-.4-.8c-.2-.4-.5-.4-.7-.4-.4 0-.8.2-1 .6-.4.5-.5 1.2-.2 2 .3 1.1 1.1 2.3 1.9 2.9Z" fill="#fff" /></svg>
      </a>
      <a style={{ width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }} href="https://www.instagram.com/vimecascenseur" target="_blank" rel="noopener noreferrer" aria-label={t('Instagram : @vimecascenseur')}>
        <svg width="44" height="44" viewBox="0 0 20 20" fill="none" aria-hidden="true"><defs><linearGradient id={instagramGradientId} x1="2" y1="18" x2="18" y2="2" gradientUnits="userSpaceOnUse"><stop stopColor="#FFDC80" /><stop offset=".35" stopColor="#FCAF45" /><stop offset=".65" stopColor="#F77737" /><stop offset=".82" stopColor="#C13584" /><stop offset="1" stopColor="#833AB4" /></linearGradient></defs><rect x="1" y="1" width="18" height="18" rx="5" fill={`url(#${instagramGradientId})`} /><rect x="5" y="5" width="10" height="10" rx="3" stroke="#fff" strokeWidth="1.5" /><circle cx="10" cy="10" r="2.5" stroke="#fff" strokeWidth="1.5" /><circle cx="14" cy="6" r="1" fill="#fff" /></svg>
      </a>
    </div>
  );
}
