import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { useLanguage } from '@/i18n/LanguageContext';

const elevators = [
  {
    title: 'Immeuble et résidence',
    description: 'Des solutions d’ascenseurs fiables et confortables, conçues pour faciliter les déplacements quotidiens dans les immeubles et les résidences. Elles allient performance, sécurité et durabilité.',
    image: '/images/ascenseur-immeuble-residence.png',
    imageAlt: 'Immeuble et résidence',
  },
  {
    title: 'Villa et riad',
    description: 'Des ascenseurs élégants et personnalisés, parfaitement intégrés à l’architecture des villas et des riads. Chaque installation apporte confort, discrétion et harmonie à votre espace.',
    image: '/images/ascenseur-villa-riad.png',
    imageAlt: 'Villa et riad',
  },
  {
    title: 'Hôtel et bureaux',
    description: 'Des solutions d’ascenseurs adaptées aux hôtels et aux espaces professionnels, conçues pour répondre aux exigences de confort, de fluidité et d’esthétique. Elles valorisent vos espaces tout en assurant une circulation agréable.',
    image: '/images/cabine-doree.png',
    imageAlt: "Cabine d'ascenseur aux finitions dorées, miroirs et marbre",
  },
  {
    title: 'Panoramique',
    description: 'Des ascenseurs panoramiques au design moderne, offrant une vue dégagée et une expérience de déplacement unique. Leurs parois vitrées apportent luminosité, élégance et ouverture à votre espace.',
    image: '/images/ascenseur-panoramique.png',
    imageAlt: 'Panoramique',
  },
];

export function Ascenseurs() {
  const { t } = useLanguage();
  const [activeImage, setActiveImage] = useState<(typeof elevators)[number] | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    if (!activeImage) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveImage(null);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [activeImage]);

  return <>
    <PageHeader title="Ascenseurs" intro="Des ascenseurs de personnes conçus pour accompagner chaque usage, du premier échange à la mise en service." />
    <section className="section"><div className="container narrow-content">
      <div className="product-list">
        {elevators.map(({ title, description, image, imageAlt }) => <article className="product-row" key={title}>
          <button
            className="elevator-photo-trigger"
            type="button"
            aria-label={t('Agrandir la photo')}
            onClick={(event) => {
              returnFocusRef.current = event.currentTarget;
              setActiveImage({ title, description, image, imageAlt });
            }}
          >
            <img className="product-visual product-visual-photo" src={image} alt={t(imageAlt)} loading="lazy" />
          </button>
          <div className="product-copy"><h2>{t(title)}</h2><p>{t(description)}</p><Link className="text-link" to="/contact">{t('Demander un devis')} <ArrowRight size={16} /></Link></div>
        </article>)}
      </div>
      <div className="section-action"><Link className="button button-red" to="/contact">{t('Demander une étude')} <ArrowRight size={17} /></Link></div>
    </div></section>
    {activeImage && <div
      className="elevator-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={t('Photo agrandie')}
      onClick={(event) => {
        if (event.target === event.currentTarget) setActiveImage(null);
      }}
    >
      <button
        ref={closeButtonRef}
        className="elevator-lightbox-close"
        type="button"
        aria-label={t('Fermer')}
        onClick={() => setActiveImage(null)}
      >
        <X size={28} aria-hidden="true" />
      </button>
      <img className="elevator-lightbox-image" src={activeImage.image} alt={t(activeImage.imageAlt)} />
    </div>}
  </>;
}
