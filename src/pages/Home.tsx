import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { Ascenseurs } from './Ascenseurs';
import { MonteCharges } from './MonteCharges';
import { Modernisation } from './Modernisation';
import { Services } from './Services';
import { Segments } from './Segments';
import { About } from './About';
import { AvisClients } from './AvisClients';
import { Contact } from './Contact';

function HeroElevatorVisual() {
  const [floor, setFloor] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setFloor(5);
      return;
    }
    const timer = window.setInterval(() => {
      setFloor((current) => current < 5 ? current + 1 : current);
    }, 340);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="hero-elevator-visual">
      <div className="hero-photo-visual">
        <div className="floor-display"><span>{floor}</span></div>
        <img src="/images/Hero (Accueil).png" alt={t("Cabine d'ascenseur à motifs zellige et inox.")} loading="eager" />
      </div>
    </div>
  );
}

export function Home() {
  const { language, t } = useLanguage();
  const modernisationTitle = language === 'ar' ? 'Modernisation des ascenseurs' : 'Modernisation';

  return (
    <>
      <section id="accueil" className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>{t('Installation, entretien et modernisation d’ascenseurs.')}</h1>
            <p className="hero-intro">{t('Nous installons, entretenons et modernisons des ascenseurs pour les immeubles, les maisons et les professionnels.')}</p>
            <div className="hero-actions">
              <Link className="button button-red" to="/#contact">{t('Demander un devis')} <ArrowRight size={17} /></Link>
              <Link className="button button-outline" to="/#ascenseurs">{t('Voir les ascenseurs')}</Link>
            </div>
          </div>
          <HeroElevatorVisual />
        </div>
      </section>

      <section className="service-tiles" aria-label={t('Nos services')}>
        <Link to="/#ascenseurs" className="service-tile tile-navy"><h2>{t('Ascenseurs')}</h2><p>{t('Des ascenseurs pour immeubles, maisons et locaux professionnels.')}</p><strong>{t('En savoir plus')} <ArrowRight size={16} /></strong></Link>
        <Link to="/#services" className="service-tile tile-deep"><h2>{t('Entretien et dépannage')}</h2><p>{t('Nous faisons les visites d’entretien et intervenons en cas de panne.')}</p><strong>{t('En savoir plus')} <ArrowRight size={16} /></strong></Link>
        <Link to="/#modernisation" className="service-tile tile-blue"><h2>{t(modernisationTitle)}</h2><p>{t("Nous remplaçons les portes, la cabine ou les commandes d'un ascenseur ancien.")}</p><strong>{t('En savoir plus')} <ArrowRight size={16} /></strong></Link>
      </section>

      <section id="ascenseurs"><Ascenseurs /></section>
      <section id="monte-charges"><MonteCharges /></section>
      <section id="modernisation"><Modernisation /></section>
      <section id="services"><Services /></section>
      <section id="segments"><Segments /></section>
      <section id="a-propos"><About /></section>
      <section id="avis"><AvisClients /></section>
      <section id="contact"><Contact /></section>
    </>
  );
}