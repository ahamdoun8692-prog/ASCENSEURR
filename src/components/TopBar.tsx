import { MapPin, Phone, Clock3 } from 'lucide-react';

const items = [
  { icon: MapPin, text: 'Bureau 44, 158 Rue Sidi Ghanem, Marrakech' },
  { icon: Phone, text: '06 88 05 15 14', href: 'tel:+212688051514' },
  { icon: Clock3, text: 'Ouvert jusqu’à 17 h' },
];

function TopBarContent() {
  return (
    <div className="topbar-content">
      {items.map(({ icon: Icon, text, href }, index) => (
        <div className="topbar-item" key={text}>
          {<span className="topbar-dot" aria-hidden="true" />}
          <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
          {href ? <a href={href}>{text}</a> : <span>{text}</span>}
        </div>
      ))}
    </div>
  );
}

export function TopBar() {
  return (
    <div className="topbar" aria-label="Informations pratiques">
      <div className="topbar-viewport">
        <div className="topbar-track">
          <TopBarContent />
          <div aria-hidden="true"><TopBarContent /></div>
        </div>
      </div>
    </div>
  );
}
