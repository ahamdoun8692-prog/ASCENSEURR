import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';

type PageHeaderProps = {
  title: string;
  intro: string;
};

export function PageHeader({ title, intro }: PageHeaderProps) {
  const { t } = useLanguage();

  return (
    <section className="page-header">
      <div className="container">
        <nav className="breadcrumb" aria-label={t('Fil d’Ariane')}>
          <Link to="/">{t('Accueil')}</Link>
          <span aria-hidden="true">/</span>
          <span>{t(title)}</span>
        </nav>
        <h1>{t(title)}</h1>
        <p>{t(intro)}</p>
      </div>
    </section>
  );
}
