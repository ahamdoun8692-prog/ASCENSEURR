import { PageHeader } from '@/components/PageHeader';
import { customerReviews } from '@/data/customerReviews';
import { useLanguage } from '@/i18n/LanguageContext';

export function AvisClients() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader title="Avis clients" intro="Les retours de nos clients sur nos interventions et notre accompagnement." />
      <section className="section">
        <div className="container narrow-content">
          {customerReviews.map((review) => (
            <figure className="review" key={review.quote}>
              <div className="review-mark">“</div>
              <blockquote>{t(review.quote)}</blockquote>
              <figcaption>{t(review.source)}, note de {t(review.rating)}.</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
