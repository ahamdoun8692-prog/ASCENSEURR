import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { TopBar } from '@/components/TopBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/i18n/LanguageContext';

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'Vemic Concept Ascenseur — Marrakech', description: 'Installation, maintenance et modernisation d’ascenseurs à Marrakech pour les immeubles, maisons et professionnels.' },
  '/ascenseurs': { title: 'Ascenseurs de personnes — Vemic Concept', description: 'Découvrez les solutions d’ascenseurs de personnes de Vemic Concept Ascenseur à Marrakech.' },
  '/monte-charges': { title: 'Monte-charges — Vemic Concept', description: 'Des monte-charges adaptés aux usages professionnels, commerces, cuisines et ateliers à Marrakech.' },
  '/modernisation': { title: 'Modernisation — Vemic Concept', description: 'Modernisez votre ascenseur existant avec un diagnostic clair et des priorités bien définies.' },
  '/services': { title: 'Maintenance et dépannage — Vemic Concept', description: 'Maintenance préventive et dépannage d’ascenseurs à Marrakech, avec un contact direct.' },
  '/segments': { title: 'Segments — Vemic Concept', description: 'Des solutions d’ascenseurs adaptées aux bâtiments résidentiels, bureaux, hôtels, commerces et santé.' },
  '/a-propos': { title: 'À propos — Vemic Concept Ascenseur', description: 'Découvrez Vemic Concept Ascenseur, une entreprise locale de service d’ascenseurs dirigée par une femme.' },
  '/avis': { title: 'Avis clients — Vemic Concept Ascenseur', description: 'Découvrez les avis clients de Vemic Concept Ascenseur à Marrakech.' },
  '/contact': { title: 'Contact — Vemic Concept Ascenseur', description: 'Contactez Vemic Concept Ascenseur à Marrakech pour un projet, une question ou une panne.' },
};

export function Layout() {
  const { t } = useLanguage();
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('vemic-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('vemic-theme', theme);
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const metadata = pageMeta[location.pathname] ?? pageMeta['/'];
    document.title = t(metadata.title);
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }
    description.setAttribute('content', t(metadata.description));
  }, [location.pathname, location.hash, t]);

  return (
    <div className="app-shell min-h-screen">
      <TopBar />
      <Header theme={theme} onToggleTheme={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} />
      <main><Outlet /></main>
      <Footer />
    </div>
  );
}
