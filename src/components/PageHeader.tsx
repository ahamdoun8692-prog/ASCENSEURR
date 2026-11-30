import { Link } from 'react-router-dom';

type PageHeaderProps = {
  title: string;
  intro: string;
};

export function PageHeader({ title, intro }: PageHeaderProps) {
  return (
    <section className="page-header">
      <div className="container">
        <nav className="breadcrumb" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span>{title}</span>
        </nav>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}
