import { PageHeader } from '@/components/PageHeader';
import { useLanguage } from '@/i18n/LanguageContext';

const segments = [
  ['Résidentiel', 'Immeubles, maisons et résidences.'],
  ['Bureaux', 'Des déplacements fluides pour vos équipes.'],
  ['Hôtels et riads', 'Le confort des visiteurs, dès l’arrivée.'],
  ['Commerces', 'Des flux plus simples pour vos clients.'],
  ['Santé', 'Une circulation adaptée aux personnes.'],
];

export function Segments() {
  const { t } = useLanguage();

  return <>
    <PageHeader title="Segments" intro="Une approche qui s’adapte à votre bâtiment, à vos utilisateurs et à votre façon de travailler." />
    <section className="section"><div className="container"><div className="segments-grid">{segments.map(([title, text]) => <article className="segment-card" key={title}><h2>{t(title)}</h2><p>{t(text)}</p></article>)}</div></div></section>
  </>;
}
