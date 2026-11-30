import { PhoneCall, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';

export function Services() {
  return <>
    <PageHeader title="Services" intro="Maintenance préventive et dépannage clair pour garder votre ascenseur disponible et suivi." />
    <section className="section"><div className="container">
      <div className="services-offerings">
        <article className="modernisation-card"><h2>Entretien</h2><p>Visites régulières, réglages et contrôle de la sécurité.</p></article>
        <article className="modernisation-card"><h2>Installation</h2><p>Ascenseurs de personnes et monte-charges adaptés à votre bâtiment.</p><Link className="text-link" to="/ascenseurs">Voir les ascenseurs</Link></article>
        <article className="modernisation-card"><h2>Rénovation</h2><p>Remise à niveau des commandes, des portes et de la cabine.</p><Link className="text-link" to="/modernisation">Voir la modernisation</Link></article>
      </div>
      <div className="section-action"><a className="text-link text-link-light" href="tel:+212688051514"><PhoneCall size={16} /> Appeler maintenant <ArrowRight size={16} /></a></div>
    </div></section>
  </>;
}
