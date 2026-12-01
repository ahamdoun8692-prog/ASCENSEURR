import { FormEvent } from 'react';
import { Clock3, MapPin, Phone, Send } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { SocialLinks } from '@/components/SocialLinks';
import { useLanguage } from '@/i18n/LanguageContext';

export function Contact() {
  const { t } = useLanguage();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '');
    const phone = String(form.get('phone') ?? '');
    const need = t(String(form.get('need') ?? 'Nouvelle installation'));
    const message = String(form.get('message') ?? '');
    const text = `${t('Bonjour Vemic Concept Ascenseur,')}\n\n${t('Nom')} : ${name}\n${t('Téléphone')} : ${phone}\n${t('Besoin')} : ${need}\n${t('Message')} : ${message}`;
    window.open(`https://wa.me/212688051514?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  return <>
    <PageHeader title="Contact" intro="Un projet, une question ou une panne ? Écrivez-nous et nous vous répondrons directement." />
    <section className="section"><div className="container contact-grid">
      <div className="contact-form-wrap"><h2>{t('Parlons de votre besoin')}</h2><p>{t('Quelques informations suffisent pour démarrer un échange utile.')}</p><form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">{t('Nom')}<input id="name" name="name" type="text" required /></label>
        <label htmlFor="phone">{t('Téléphone')}<input id="phone" name="phone" type="tel" required /></label>
        <label htmlFor="need">{t('Besoin')}<select id="need" name="need" defaultValue="Nouvelle installation"><option value="Nouvelle installation">{t('Nouvelle installation')}</option><option value="Maintenance">{t('Maintenance')}</option><option value="Dépannage">{t('Dépannage')}</option><option value="Modernisation">{t('Modernisation')}</option></select></label>
        <label htmlFor="message">{t('Message')}<textarea id="message" name="message" rows={5} required /></label>
        <button className="button button-red" type="submit"><Send size={16} /> {t('Ouvrir WhatsApp')}</button>
      </form></div>
      <aside className="contact-details"><div className="detail-item"><MapPin size={20} /><div><strong>{t('Adresse')}</strong><p>{t('Bureau 44')}<br />{t('158 Rue Sidi Ghanem')}<br />{t('Marrakech, Maroc')}</p></div></div><div className="detail-item"><Phone size={20} /><div><strong>{t('Téléphone')}</strong><p><a href="tel:+212688051514">06 88 05 15 14</a></p></div></div><div className="detail-item"><Clock3 size={20} /><div><strong>{t('Horaires')}</strong><p>{t('Du lundi au samedi')}<br />{t('Ouvert jusqu’à 17 h')}</p></div></div>
        <SocialLinks />
      </aside>
    </div></section>
    <section className="map-section"><div className="container">
      <iframe title={t('Localisation de Vemic Concept Ascenseur à Marrakech')} src="https://www.google.com/maps?q=31.6643054,-8.0378459&z=17&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <a className="text-link" href="https://maps.app.goo.gl/JWSd8A7UZeia4C2Z6" target="_blank" rel="noopener noreferrer">{t('Google Maps')}</a>
    </div></section>
  </>;
}
