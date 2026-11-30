import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';

const elevators = [
  ['Immeuble et résidence', 'Une desserte fiable pour les habitants, les visiteurs et les usages du quotidien.'],
  ['Villa et riad', 'Un ascenseur intégré avec discrétion dans un projet résidentiel singulier.'],
  ['Hôtel et bureaux', 'Fluidifier les déplacements tout en respectant le rythme de votre établissement.'],
  ['Panoramique', 'Donner une autre perspective à l’architecture avec une cabine ouverte sur le lieu.'],
];

export function Ascenseurs() {
  return <>
    <PageHeader title="Ascenseurs" intro="Des ascenseurs de personnes conçus pour accompagner chaque usage, du premier échange à la mise en service." />
    <section className="section"><div className="container narrow-content">
      <div className="product-list">
        {elevators.map(([title, text]) => <article className="product-row" key={title}>
          {title === 'Hôtel et bureaux'
            ? <img className="product-visual product-visual-photo" src="/images/cabine-doree.png" alt="Cabine d'ascenseur aux finitions dorées, miroirs et marbre" loading="lazy" />
            : <div className="product-visual" aria-hidden="true"><div className="visual-cabin"><i /><i /></div></div>}
          <div className="product-copy"><h2>{title}</h2><p>{text}</p><Link className="text-link" to="/contact">Parler de votre projet <ArrowRight size={16} /></Link></div>
        </article>)}
      </div>
      <div className="section-action"><Link className="button button-red" to="/contact">Demander une étude <ArrowRight size={17} /></Link></div>
    </div></section>
  </>;
}
