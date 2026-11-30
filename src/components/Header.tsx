import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from '@/components/ThemeToggle';

type HeaderProps = {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
};

type DropdownItem = {
  to: string;
  title: string;
  description: string;
};

const productItems: DropdownItem[] = [
  { to: '/ascenseurs', title: 'Ascenseurs de personnes', description: 'Pour immeubles, villas, riads et hôtels.' },
  { to: '/monte-charges', title: 'Monte-charges', description: 'Déplacer les charges avec méthode et sécurité.' },
];

const serviceItems: DropdownItem[] = [
  { to: '/services#maintenance', title: 'Maintenance', description: 'Prévenir les arrêts et prolonger la durée de vie.' },
  { to: '/services#depannage', title: 'Dépannage', description: 'Une réponse claire quand l’ascenseur s’arrête.' },
];

function Dropdown({ label, items }: { label: string; items: DropdownItem[] }) {
  const location = useLocation();
  const isActive = items.some((item) => location.pathname === item.to.split('#')[0]);

  return (
    <div className="nav-dropdown">
      <button className={`nav-dropdown-trigger${isActive ? ' active' : ''}`} type="button">
        {label}<ChevronDown size={15} strokeWidth={1.8} />
      </button>
      <div className="dropdown-menu">
        {items.map((item) => (
          <NavLink key={item.to} to={item.to} className="dropdown-link">
            <strong>{item.title}</strong>
            <span>{item.description}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

function MobileLink({ to, children, onClick }: { to: string; children: string; onClick: () => void }) {
  return <NavLink to={to} onClick={onClick} className={({ isActive }) => `mobile-nav-link${isActive ? ' is-active' : ''}`}>{children}</NavLink>;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Vemic Concept Ascenseur, accueil">
          <img src={theme === 'light' ? '/logo-dark.png' : '/logo-light.png'} alt="" />
          <span><strong>Vemic Concept</strong><small>Ascenseurs</small></span>
        </Link>

        <nav className="desktop-nav" aria-label="Navigation principale">
          <Dropdown label="Ascenseurs" items={productItems} />
          <NavLink to="/modernisation" className="main-nav-link">Modernisation</NavLink>
          <Dropdown label="Services" items={serviceItems} />
          <NavLink to="/segments" className="main-nav-link">Segments</NavLink>
          <NavLink to="/a-propos" className="main-nav-link">À propos</NavLink>
          <NavLink to="/avis" className="main-nav-link">Avis clients</NavLink>
          <NavLink to="/contact" className="button button-red header-contact">Contact</NavLink>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>

        <div className="mobile-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div id="mobile-navigation" className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}>
        <nav className="container mobile-nav" aria-label="Navigation mobile">
          <MobileLink to="/ascenseurs" onClick={() => setMenuOpen(false)}>Ascenseurs de personnes</MobileLink>
          <MobileLink to="/monte-charges" onClick={() => setMenuOpen(false)}>Monte-charges</MobileLink>
          <MobileLink to="/modernisation" onClick={() => setMenuOpen(false)}>Modernisation</MobileLink>
          <MobileLink to="/services" onClick={() => setMenuOpen(false)}>Services</MobileLink>
          <MobileLink to="/segments" onClick={() => setMenuOpen(false)}>Segments</MobileLink>
          <MobileLink to="/a-propos" onClick={() => setMenuOpen(false)}>À propos</MobileLink>
          <MobileLink to="/avis" onClick={() => setMenuOpen(false)}>Avis clients</MobileLink>
          <Link to="/contact" className="button button-red mobile-contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
