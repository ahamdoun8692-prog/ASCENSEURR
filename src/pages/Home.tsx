import { useEffect, useState } from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';

const buildingTypes = [
  ['Résidentiel', 'Immeubles et maisons'],
  ['Bureaux', 'Un accès fluide chaque jour'],
  ['Hôtels et riads', 'Le confort dès l’entrée'],
  ['Commerces', 'Des flux mieux maîtrisés'],
  ['Santé', 'Une circulation sans détour'],
];

function ElevatorIllustration() {
  const [floor, setFloor] = useState(0);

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
        <img src="/images/Hero (Accueil).png" alt="Cabine d'ascenseur aux panneaux décoratifs et finitions dorées" loading="eager" />
        <div className="floor-display"><span>{floor}</span></div>
      </div>
      <div className="elevator-scene hero-mobile-illustration" aria-label={`Illustration d'une cabine d'ascenseur au niveau ${floor}`} role="img">
        <div className="elevator-art">
          <div className="elevator-cable" />
          <div className="elevator-frame">
            <div className="floor-display"><span>{floor}</span></div>
            <div className="elevator-door"><div /><div /></div>
            <div className="elevator-floor" />
          </div>
          <div className="elevator-line" />
        </div>
      </div>
    </div>
  );
}

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Le transport vertical, sans panne ni surprise.</h1>
            <p className="hero-intro">Installation, maintenance et modernisation d'ascenseurs à Marrakech, pour les immeubles, les maisons et les professionnels.</p>
            <div className="hero-actions">
              <Link className="button button-red" to="/contact">Demander un devis <ArrowRight size={17} /></Link>
              <Link className="button button-outline" to="/ascenseurs">Voir les ascenseurs</Link>
            </div>
          </div>
          <ElevatorIllustration />
        </div>
      </section>

      <section className="service-tiles" aria-label="Nos expertises">
        <Link to="/ascenseurs" className="service-tile tile-navy"><h2>Ascenseurs</h2><p>Une solution pensée pour le bâtiment, ses usages et ses occupants.</p><strong>En savoir plus <ArrowRight size={16} /></strong></Link>
        <Link to="/services" className="service-tile tile-deep"><h2>Maintenance et dépannage</h2><p>Un suivi régulier et une réponse directe quand chaque minute compte.</p><strong>En savoir plus <ArrowRight size={16} /></strong></Link>
        <Link to="/modernisation" className="service-tile tile-blue"><h2>Modernisation</h2><p>Améliorer l’existant sans perdre de vue le confort ni la sécurité.</p><strong>En savoir plus <ArrowRight size={16} /></strong></Link>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-heading"><h2>Pour quel type de bâtiment&nbsp;?</h2><p>Chaque projet commence par une compréhension précise du lieu.</p></div>
          <div className="building-grid">
            {buildingTypes.map(([title, text]) => <div className="building-cell" key={title}><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section local-section">
        <div className="container local-grid">
          <div className="local-copy"><h2>Une équipe locale, un contact direct</h2><p>À Marrakech, vous échangez avec une équipe qui connaît les contraintes du terrain et reste disponible du premier diagnostic au suivi après intervention.</p><Link className="text-link" to="/a-propos">Qui sommes-nous <ArrowRight size={16} /></Link></div>
          <figure className="review"><div className="review-mark">“</div><blockquote>Excellent service, merci Chef Khalid.</blockquote><figcaption>Avis Google Maps, note de 5,0 sur 5.</figcaption></figure>
        </div>
      </section>

      <section className="cta-band"><div className="container cta-inner"><div><h2>Un projet ou une panne&nbsp;?</h2><p>Parlons de la bonne réponse pour votre bâtiment.</p></div><Link className="button button-white" to="/contact"><PhoneCall size={17} /> Prendre contact</Link></div></section>
    </>
  );
}
