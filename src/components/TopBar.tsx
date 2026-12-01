import { MapPin, Phone, Clock3 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const items = [
  { icon: MapPin, text: 'Bureau 44, 158 Rue Sidi Ghanem, Marrakech' },
  { icon: Phone, text: '06 88 05 15 14', href: 'tel:+212688051514' },
  { icon: Clock3, text: 'Ouvert jusqu’à 17 h' },
];

function TopBarContent() {
  const { t } = useLanguage();

  return (
    <div className="topbar-content">
      {items.map(({ icon: Icon, text, href }, index) => (
        <div className="topbar-item" key={`${text}-${index}`}>
          {<span className="topbar-dot" aria-hidden="true" />}
          <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
          {href ? <a href={href}>{t(text)}</a> : <span>{t(text)}</span>}
        </div>
      ))}
    </div>
  );
}

export function TopBar() {
  const { t } = useLanguage();

  return (
    <div className="topbar" aria-label={t('Informations pratiques')}>
      <div className="topbar-viewport">
        <div className="topbar-track">
          <TopBarContent />
          <div aria-hidden="true"><TopBarContent /></div>
        </div>
      </div>
    </div>
  );
}
