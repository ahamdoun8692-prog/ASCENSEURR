import { Check } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { useLanguage } from '@/i18n/LanguageContext';

const commitments = ['Diagnostic clair avant devis', 'Interventions expliquées', 'Délais annoncés et respectés', 'Suivi après chaque intervention'];

export function About() {
  const { t } = useLanguage();

  return <>
    <PageHeader title="À propos" intro="Une entreprise de service d’ascenseurs locale, attentive à la qualité de la relation autant qu’à celle du travail." />
    <section className="section"><div className="container about-grid">
      <div className="about-statement"><h2>{t('Vemic Concept Ascenseur est une entreprise de service d’ascenseurs dirigée par une femme.')}</h2><p>{t('Notre méthode est simple\u00a0: écouter le besoin, regarder la réalité du bâtiment et expliquer les options avec des mots clairs. Vous savez ce qui est proposé, pourquoi et dans quel délai.')}</p></div>
      <div className="commitments"><h2>{t('Nos engagements')}</h2><ul>{commitments.map((item) => <li key={item}><Check size={17} />{t(item)}</li>)}</ul></div>
    </div></section>
  </>;
}
