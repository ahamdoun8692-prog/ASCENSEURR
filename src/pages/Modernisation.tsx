import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { useLanguage } from '@/i18n/LanguageContext';

const points = [
  ['Commandes', 'Rendre les commandes plus simples, plus précises et mieux adaptées à l’usage.'],
  ['Portes', 'Améliorer les ouvertures, les fermetures et la sécurité des accès.'],
  ['Cabine', 'Repenser le confort, la lisibilité et l’apparence de la cabine.'],
  ['Diagnostic', 'Commencer par un état des lieux clair avant de choisir les priorités.'],
];

export function Modernisation() {
  const { t } = useLanguage();

  return <>
    <PageHeader title="Modernisation" intro="Faire évoluer votre ascenseur existant avec une vision claire des priorités et du budget." />
    <section className="section"><div className="container">
      <div className="modernisation-lead"><h2>{t('Améliorer l’existant, sans repartir de zéro.')}</h2><p>{t('Une modernisation bien menée peut améliorer la sécurité, le confort et la disponibilité de votre ascenseur. Nous vous aidons à distinguer l’urgent de l’utile.')}</p></div>
      <div className="modernisation-grid">{points.map(([title, text]) => <article key={title} className="modernisation-card"><h2>{t(title)}</h2><p>{t(text)}</p></article>)}</div>
      <div className="section-action"><Link className="button button-red" to="/contact">{t('Demander un diagnostic')} <ArrowRight size={17} /></Link></div>
    </div></section>
  </>;
}
