import { useState } from 'react';
import SphereMorph from './SphereMorph.jsx';
import { useLang } from '../i18n.jsx';

export default function Contact() {
  const { ui, lang } = useLang();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const body = [form.name, form.email, '', form.message].join('\n');
    window.location.href = 'mailto:contact@ndaoo.com?subject=NDAOO&body=' + encodeURIComponent(body);
  };

  return (
    <section id="contact" className="section section--dark contact-hero">
      <div className="container contact">
        <SphereMorph />
        <div className="contact__content">
          <div className="reveal">
            <h2>{ui.contactTitle}</h2>
            <p className="lead">{ui.contactLead}</p>
          </div>
          <form onSubmit={onSubmit} className="form reveal" style={{ '--i': 1 }}>
              <label>{ui.name}<input value={form.name} onChange={set('name')} required /></label>
              <label>{ui.email}<input type="email" value={form.email} onChange={set('email')} required /></label>
              <label>{ui.message}<textarea rows="4" value={form.message} onChange={set('message')} /></label>
              <button className="btn btn--accent" type="submit">{lang === 'fr' ? 'Préparer le courriel' : 'Prepare email'}</button>
              <p>{lang === 'fr' ? 'Confirmez l’envoi dans votre messagerie ou écrivez à ' : 'Send from your email app or write to '}<a href="mailto:contact@ndaoo.com">contact@ndaoo.com</a></p>
            </form>

        </div>
      </div>
    </section>
  );
}
