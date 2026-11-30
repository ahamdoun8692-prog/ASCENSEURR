import { FormEvent } from 'react';
import { Clock3, MapPin, Phone, Send } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { SocialLinks } from '@/components/SocialLinks';

export function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '');
    const phone = String(form.get('phone') ?? '');
    const need = String(form.get('need') ?? '');
    const message = String(form.get('message') ?? '');
    const text = `Bonjour Vemic Concept Ascenseur,\n\nNom : ${name}\nTéléphone : ${phone}\nBesoin : ${need}\nMessage : ${message}`;
    window.open(`https://wa.me/212688051514?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  return <>
    <PageHeader title="Contact" intro="Un projet, une question ou une panne ? Écrivez-nous et nous vous répondrons directement." />
    <section className="section"><div className="container contact-grid">
      <div className="contact-form-wrap"><h2>Parlons de votre besoin</h2><p>Quelques informations suffisent pour démarrer un échange utile.</p><form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Nom<input id="name" name="name" type="text" required /></label>
        <label htmlFor="phone">Téléphone<input id="phone" name="phone" type="tel" required /></label>
        <label htmlFor="need">Besoin<select id="need" name="need" defaultValue="Nouvelle installation"><option>Nouvelle installation</option><option>Maintenance</option><option>Dépannage</option><option>Modernisation</option></select></label>
        <label htmlFor="message">Message<textarea id="message" name="message" rows={5} required /></label>
        <button className="button button-red" type="submit"><Send size={16} /> Ouvrir WhatsApp</button>
      </form></div>
      <aside className="contact-details"><div className="detail-item"><MapPin size={20} /><div><strong>Adresse</strong><p>Bureau 44<br />158 Rue Sidi Ghanem<br />Marrakech, Maroc</p></div></div><div className="detail-item"><Phone size={20} /><div><strong>Téléphone</strong><p><a href="tel:+212688051514">06 88 05 15 14</a></p></div></div><div className="detail-item"><Clock3 size={20} /><div><strong>Horaires</strong><p>Du lundi au samedi<br />Ouvert jusqu’à 17 h</p></div></div>
        <SocialLinks />
      </aside>
    </div></section>
    <section className="map-section"><div className="container"><iframe title="Localisation de Vemic Concept Ascenseur à Marrakech" src="https://www.google.com/maps/place/Vemic+consept+ascenseur/@31.6643099,-8.0404208,17z/data=!4m6!3m5!1s0x62d86296860e8e41:0xc7f02c2261d9f6bc!8m2!3d31.6643054!4d-8.0378459!16s%2Fg%2F11l361q1s1?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section>
  </>;
}
