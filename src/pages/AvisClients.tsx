import { PageHeader } from '@/components/PageHeader';
import { customerReviews } from '@/data/customerReviews';

export function AvisClients() {
  return (
    <>
      <PageHeader title="Avis clients" intro="Les retours de nos clients sur nos interventions et notre accompagnement." />
      <section className="section">
        <div className="container narrow-content">
          {customerReviews.map((review) => (
            <figure className="review" key={review.quote}>
              <div className="review-mark">“</div>
              <blockquote>{review.quote}</blockquote>
              <figcaption>{review.source}, note de {review.rating}.</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
