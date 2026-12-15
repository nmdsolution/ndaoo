import { posts } from '../posts.js';
import { useLang } from '../i18n.jsx';

export default function Insights() {
  const fr = useLang().lang === 'fr';
  return <section className="section journal"><div className="container">
    <p className="eyebrow">NDAOO / BLOG</p>
    <h2>{fr ? 'Guides pratiques pour les PME' : 'Practical guides in French'}</h2>
    <div className="cols-3" lang="fr">{posts.slice(0,3).map(([slug, tag, title, intro], i) =>
      <a key={slug} className="card reveal" href={'/blog/'+slug+'/'} style={{'--i':i}}>
        <strong>0{i+1} / {tag} ↗</strong><h3>{title}</h3><p>{intro}</p>
      </a>)}</div>
    <a href="/blog/" className="btn btn--dark">{fr ? 'Voir les 10 guides' : 'Browse all 10 guides'}</a>
  </div></section>;
}