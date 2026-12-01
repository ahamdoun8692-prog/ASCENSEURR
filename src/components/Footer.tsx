import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-intro">
          <img className="footer-logo" src="/logo-light.png" alt={t('Vemic Concept Ascenseur')} />
          <strong>{t('Vemic Concept Ascenseur')}</strong>
          <p>{t('Une présence locale pour des ascenseurs suivis, fiables et adaptés à chaque bâtiment.')}</p>
          <a className="button button-red" href="tel:+212688051514">
            <Phone size={17} strokeWidth={1.8} />
            {t('Appeler le 06 88 05 15 14')}
          </a>
        </div>
        <div className="footer-column">
          <h2>{t('Produits')}</h2>
          <Link to="/ascenseurs">{t('Ascenseurs')}</Link>
          <Link to="/monte-charges">{t('Monte-charges')}</Link>
          <Link to="/modernisation">{t('Modernisation')}</Link>
        </div>
        <div className="footer-column">
          <h2>{t('Société')}</h2>
          <Link to="/services">{t('Services')}</Link>
          <Link to="/segments">{t('Segments')}</Link>
          <Link to="/a-propos">{t('À propos')}</Link>
          <Link to="/avis">{t('Avis clients')}</Link>
          <Link to="/contact">{t('Contact')} <ArrowUpRight size={15} /></Link>
        </div>
        <div className="footer-column">
          <h2>{t('Réseaux')}</h2>
          <a href="https://wa.me/212688051514" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href="https://www.instagram.com/vimecascenseur" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div className="footer-column footer-find">
          <h2>{t('Nous trouver')}</h2>
          <p>{t('Bureau 44')}<br />{t('158 Rue Sidi Ghanem')}<br />{t('Marrakech, Maroc')}</p>
          <p>{t('Du lundi au samedi')}<br />{t('Ouvert jusqu’à 17 h')}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{t('© Vemic Concept Ascenseur, Marrakech')}</span>
      </div>
    </footer>
  );
}
