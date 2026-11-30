import { Check } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Link } from 'react-router-dom';

const uses = ['Restaurants et cuisines', 'Commerces et dépôts', 'Ateliers et entrepôts', 'Cliniques'];
const decisions = ['Charge', 'Dimensions de la cabine', 'Nombre d’arrêts', 'Accès et sécurité des portes'];

function CheckList({ items }: { items: string[] }) {
  return <ul className="check-list">{items.map((item) => <li key={item}><span><Check size={14} strokeWidth={3} /></span>{item}</li>)}</ul>;
}

export function MonteCharges() {
  return <>
    <PageHeader title="Monte-charges" intro="Pour transporter les charges avec régularité, dans les cuisines, les commerces et les espaces professionnels." />
    <section className="section"><div className="container">
      <div className="two-column-intro"><div><p className="lead">Un monte-charge doit répondre aux gestes réels de votre activité. Nous partons de vos flux, de vos contraintes et de vos priorités.</p></div><div><p>Chaque choix est défini avec vous pour obtenir une installation pratique, sûre et simple à exploiter au quotidien.</p><Link className="text-link" to="/contact">Décrire votre besoin <span aria-hidden="true">→</span></Link></div></div>
      <div className="list-panels"><article className="list-panel"><h2>Usages</h2><CheckList items={uses} /></article><article className="list-panel"><h2>Ce que nous définissons avec vous</h2><CheckList items={decisions} /></article></div>
    </div></section>
  </>;
}
