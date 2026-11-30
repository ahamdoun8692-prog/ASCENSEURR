import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-intro">
          <img className="footer-logo" src="/logo-light.png" alt="Vemic Concept Ascenseur" />
          <strong>Vemic Concept Ascenseur</strong>
          <p>Une présence locale pour des ascenseurs suivis, fiables et adaptés à chaque bâtiment.</p>
          <a className="button button-red" href="tel:+212688051514">
            <Phone size={17} strokeWidth={1.8} />
            Appeler le 06 88 05 15 14
          </a>
        </div>
        <div className="footer-column">
          <h2>Produits</h2>
          <Link to="/ascenseurs">Ascenseurs</Link>
          <Link to="/monte-charges">Monte-charges</Link>
          <Link to="/modernisation">Modernisation</Link>
        </div>
        <div className="footer-column">
          <h2>Société</h2>
          <Link to="/services">Services</Link>
          <Link to="/segments">Segments</Link>
          <Link to="/a-propos">À propos</Link>
          <Link to="/avis">Avis clients</Link>
          <Link to="/contact">Contact <ArrowUpRight size={15} /></Link>
        </div>
        <div className="footer-column">
          <h2>Réseaux</h2>
          <a href="https://wa.me/212688051514" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href="https://www.instagram.com/vimecascenseur" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div className="footer-column footer-find">
          <h2>Nous trouver</h2>
          <p>Bureau 44<br />158 Rue Sidi Ghanem<br />Marrakech, Maroc</p>
          <p>Du lundi au samedi<br />Ouvert jusqu’à 17 h</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© Vemic Concept Ascenseur, Marrakech</span>
      </div>
    </footer>
  );
}
