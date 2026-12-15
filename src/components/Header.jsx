import { links } from '../navigation.js';
import { useState } from 'react';
import logo from '../assets/logo-dark.png';
import { useLang } from '../i18n.jsx';

export default function Header() {
  const [mobile, setMobile] = useState(false);
  const { lang, setLang, ui } = useLang();
  return (
    <header className="header" onKeyDown={e => { if (e.key === "Escape") setMobile(false); }}>
      <div className="container header__bar">
        <a href="#top" className="header__logo" aria-label={ui.home}>
          <img src={logo} alt="NDAOO" />
        </a>
        <nav className={`header__nav ${mobile ? 'is-open' : ''}`} aria-label={ui.mainNav}>
          {links.map(([path, fr, en]) => (
            <a className="header__link" key={path} href={path}>{lang === 'fr' ? fr : en}</a>
          ))}
          <a className="btn btn--dark header__cta" href="#contact" onClick={() => setMobile(false)}>
            {ui.contactUs}
          </a>
          <div className="lang" role="group" aria-label={ui.language}>
            {['fr', 'en'].map((l) => (
              <button
                key={l}
                className={`lang__btn ${lang === l ? 'is-active' : ''}`}
                aria-pressed={lang === l}
                lang={l}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </nav>
        <button
          className="header__burger"
          aria-label={ui.menu}
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
