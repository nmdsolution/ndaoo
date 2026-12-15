import logo from '../assets/logo-light.png';
import { useLang } from '../i18n.jsx';
import { links, legal } from '../navigation.js';

export default function Footer() {
  const { lang, ui } = useLang();
  return <footer className="footer">
    <div className="container footer__grid">
      <a href="/"><img src={logo} alt="NDAOO" className="footer__logo" /></a>
      {[links.slice(0,2), links.slice(2), legal].map(group =>
        <ul key={group[0][0]}>{group.map(([path, fr, en]) =>
          <li key={path}><a href={path}>{lang === 'fr' ? fr : en}</a></li>)}</ul>)}
      <a href="mailto:contact@ndaoo.com">contact@ndaoo.com</a>
    </div>
    <p className="footer__copy">© {new Date().getFullYear()} NDAOO. {ui.rights}</p>
  </footer>;
}