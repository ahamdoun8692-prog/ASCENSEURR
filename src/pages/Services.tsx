import { PhoneCall, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { useLanguage } from '@/i18n/LanguageContext';

export function Services() {
  const { t } = useLanguage();

  return <>
    <PageHeader title="Services" intro="Maintenance préventive et dépannage clair pour garder votre ascenseur disponible et suivi." />
    <section className="section"><div className="container">
      <div className="services-offerings">
        <article className="modernisation-card"><h2>{t('Entretien')}</h2><p>{t('Visites régulières, réglages et contrôle de la sécurité.')}</p></article>
        <article className="modernisation-card"><h2>{t('Installation')}</h2><p>{t('Ascenseurs de personnes et monte-charges adaptés à votre bâtiment.')}</p><Link className="text-link" to="/ascenseurs">{t('Voir les ascenseurs')}</Link></article>
        <article className="modernisation-card"><h2>{t('Rénovation')}</h2><p>{t('Remise à niveau des commandes, des portes et de la cabine.')}</p><Link className="text-link" to="/modernisation">{t('Voir la modernisation')}</Link></article>
      </div>
      <div className="section-action"><a className="text-link text-link-light" href="tel:+212688051514"><PhoneCall size={16} /> {t('Appeler maintenant')} <ArrowRight size={16} /></a></div>
    </div></section>
  </>;
}
