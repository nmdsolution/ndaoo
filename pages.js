import details from './page-details.js';
import { readFileSync } from 'node:fs';
import { links, legal } from './src/navigation.js';
import { posts } from './src/posts.js';

const darkLogo = 'data:image/png;base64,' + readFileSync('src/assets/logo-dark.png').toString('base64');
const lightLogo = 'data:image/png;base64,' + readFileSync('src/assets/logo-light.png').toString('base64');

const origin = 'https://www.ndaoo.com';
const nav = items => items.map(([path,label]) => `<a href="${path}">${label}</a>`).join('');
const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const card = ([slug,tag,title,intro]) => `<a class="tile" href="/blog/${slug}/"><small>${tag} ↗</small><h2>${title}</h2><p>${intro}</p></a>`;
const grid = list => `<div class="grid">${list.map(card).join('')}</div>`;
const mail = address => `<a href="mailto:${address}">${address}</a>`;

function buildPages() {
  const files = new Map();
  const css = readFileSync('editorial.css','utf8') + '\n' + readFileSync('shared-header.css','utf8');
  function page(path,title,lead,body,category='NDAOO / CAMEROUN') {
    files.set(path,`<!doctype html><html lang="fr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)} | NDAOO</title><meta name="description" content="${escape(lead)}">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4889779736004771" crossorigin="anonymous"></script>
<link rel="canonical" href="${origin+path}"><link rel="icon" href="/favicon.svg">
<link href="https://fonts.googleapis.com/css2?family=Geologica:wght@300;400;500;600;700&display=swap" rel="stylesheet"><style>${css}</style></head><body>
<div class="site-top"><div><a href="mailto:contact@ndaoo.com">contact@ndaoo.com</a><span><span data-fr="Cameroun · FR / EN" data-en="Cameroon · FR / EN">Cameroun · FR / EN</span></span></div></div><header class="site-header"><nav aria-label="Navigation principale"><a class="brand" href="/" aria-label="NDAOO · Accueil"><img src="${darkLogo}" alt="NDAOO" width="140"></a>${nav(links)}<a href="/#contact">Contact ↗</a></nav></header>
<main><div class="mast"><div><small>${category}</small><h1>${escape(title)}</h1><p>${escape(lead)}</p></div></div>
<div class="wrap">${body}</div></main>
<footer><nav><a class="brand" href="/" aria-label="NDAOO · Accueil"><img src="${lightLogo}" alt="NDAOO" width="140"></a>${nav(legal)}${mail('contact@ndaoo.com')}</nav></footer><script>
function selectLanguage(lang){
document.querySelectorAll('[data-fr]').forEach(el=>el.textContent=el.dataset[lang]);
document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
try{localStorage.setItem('ndaoo-lang',lang)}catch(e){}
}
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>selectLanguage(el.dataset.lang)));
try{selectLanguage(localStorage.getItem('ndaoo-lang')==='en'?'en':'fr')}catch(e){}
</script></body></html>`);
  }
  page('/blog/','Le carnet des PME','Des guides de terrain pour organiser les ventes, déployer un logiciel ou tester une idée avec votre équipe.',grid(posts),'NDAOO / BLOG');
  posts.forEach(([slug,tag,title,intro],index)=>{
    const source=readFileSync('guides/'+slug+'.txt','utf8').trim();
    const words=source.replace(/^# .*$/gm,'').trim().split(/\s+/).length;
    if(words<800) throw Error(slug+' trop court : '+words);
    const headings=[];
    const content=source.split(/\r?\n/).map(line=>{
      if(!line.startsWith('# ')) return '<p>'+escape(line)+'</p>';
      const name=escape(line.slice(2));
      const id='section-'+headings.length;
      headings.push(`<a href="#${id}">${name}</a>`);
      return `<h2 id="${id}">${name}</h2>`;
    }).join('\n');
    page('/blog/'+slug+'/',title,intro,`
      <div class="reading"><aside><a href="/blog/">← Tous les guides</a><h3>Sommaire</h3>${headings.join('')}</aside>
      <article>${content}<p><a href="/#contact">Discuter de votre projet avec NDAOO ↗</a></p></article></div>
      <h2>À lire ensuite</h2>${grid([1,2].map(n=>posts[(index+n)%posts.length]))}`,
      `Blog / ${tag} · ${Math.ceil(words/210)} min de lecture`);
  });
  const info=(path,title,lead,sections,related)=>page(path,title,lead,
    '<article>'+[...sections,...(details[path]||[])].map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join('')+
    '<p><a href="/#contact">Parler de votre projet ↗</a></p></article>'+grid(related.map(i=>posts[i])));
  info('/services/','Nos services','Choisissez un point de départ selon ce qui ralentit votre équipe.',[
    ['Gestion commerciale et Dolibarr','Vos ventes, livraisons et stocks divergent ? Nous cartographions les mouvements, préparons les références et testons la reprise sur un dépôt avant de former les utilisateurs. Une commande témoin permet de contrôler chaque étape.'],
    ['Logiciels sur mesure et applications mobiles','Pour une tournée ou une intervention, nous dessinons le parcours de l’agent et celui du coordinateur. Le prototype sert à vérifier la saisie sur téléphone, la reprise après une coupure et le suivi au bureau.'],
    ['Données et intelligence artificielle','Nous partons de demandes anonymisées pour comparer un assistant à votre méthode actuelle. Vous pouvez évaluer les erreurs, le temps de contrôle et les décisions qui nécessitent une validation humaine.'],
    ['Web et infrastructure cloud','Du catalogue mobile au déploiement de votre application, nous précisons les appareils cibles, les périodes de pointe et les besoins de suivi. Pour un premier échange, décrivez une opération que vous souhaitez améliorer.']
  ],[5,0]);
  info('/secteurs/','Secteurs et usages','Voici comment cadrer un premier projet avec les personnes qui utiliseront le logiciel.',[
    ['Commerce et distribution','Un vendeur prend une commande de douze pièces tandis que le dépôt travaille en cartons. Testez les conversions et les réservations sur une seule famille de produits avant de généraliser.'],
    ['Logistique et interventions','Un chauffeur rapporte deux colis après une remise partielle. Le tableau de suivi doit montrer ce qui reste à livrer et permettre au bureau de reprogrammer le passage.'],
    ['Services et finance','Une équipe reçoit plusieurs versions d’une demande. Définissez quelle pièce fait référence, qui peut valider la réponse et où retrouver la décision.'],
    ['Santé et administration','Pour organiser les approvisionnements, commencez par les consommables et les seuils de réassort. Une démonstration sur des références fictives permet de travailler sans dossiers de patients.'],
    ['Agriculture','Une collecte associe un lot, un poids et un lieu. Testez la saisie hors ligne puis la consolidation des lots au retour de la tournée.']
  ],[2,3]);
  info('/a-propos/','À propos de NDAOO','NDAOO accompagne les PME au Cameroun dans la conception de logiciels et l’organisation de leurs données.',[
    ['Notre manière de travailler','Nous commençons par suivre une opération réelle avec votre équipe. À partir de cet exemple, nous préparons un prototype et définissons avec vous les résultats à vérifier avant le déploiement.'],
    ['Notre carnet pratique','Les guides proposent des exercices à reproduire avec vos collègues. Les commandes, montants et situations illustrent des méthodes de travail. Ils ne constituent pas des résultats clients.'],
    ['Préparer un premier échange','Indiquez votre activité, le nombre de personnes concernées et une difficulté récente. Gardez les documents confidentiels en interne. Vous pouvez écrire à '+mail('contact@ndaoo.com')+'.']
  ],[9,8]);
  page('/mentions-legales/','Mentions légales','Informations sur l’édition et la diffusion de www.ndaoo.com.',`<article>
    <h2>Édition et direction de la publication</h2><p>NGUEKI Moise Donald · NDAOO<br>${mail('moise@ndaoo.com')}</p>
    <h2>Contact commercial</h2><p>${mail('contact@ndaoo.com')}</p>
    <h2>Infrastructure</h2><p>Prestataire indiqué par l’éditeur : <a href="https://www.ovhcloud.com/">OVH</a>. Déploiement et diffusion des pages : <a href="https://vercel.com/">Vercel</a>.</p>
    <h2>Identification des demandes</h2><p>Pour une question concernant ce site, écrivez au responsable de publication en indiquant le titre de la page et son adresse. Pour une demande commerciale, utilisez contact@ndaoo.com et décrivez votre activité ainsi que le processus à améliorer. Le formulaire de contact prépare un message dans votre messagerie. L’envoi reste à confirmer par vos soins.</p><h2>Contenus</h2><p>Pour signaler une erreur ou demander une autorisation de reproduction, adressez la page concernée à la direction de publication.</p>
    <a href="/confidentialite/">Politique de confidentialité</a></article>`);
  page('/confidentialite/','Politique de confidentialité','Comment NDAOO traite vos demandes et quels services interviennent pendant votre visite.',`<article>
    <h2>Vos demandes</h2><p>Le formulaire prépare un courriel avec votre nom, votre adresse et votre message dans votre application de messagerie. NDAOO reçoit ces informations lorsque vous envoyez le courriel. Elles servent à répondre et à suivre le projet avec vous. Limitez votre message aux éléments nécessaires. Pour toute question sur la conservation de votre échange, écrivez à l’éditeur.</p>
    <h2>Navigation</h2><p>La page d’accueil mémorise la langue choisie dans le stockage de session du navigateur sous la clé ndaoo-lang. Vous pouvez effacer cette préférence dans les données du site. Les requêtes vers Vercel et, sur l’accueil, Google Fonts transmettent des informations techniques dont l’adresse IP et les caractéristiques du navigateur.</p>
    <h2>Google AdSense et cookies publicitaires</h2><p>La page d’accueil charge Google AdSense. Google et d’autres fournisseurs tiers peuvent utiliser des cookies ou identifiants pour sélectionner et mesurer des annonces. Selon vos choix, Google et ses partenaires peuvent personnaliser ces annonces à partir de vos visites précédentes sur ce site et sur d’autres sites.</p>
    <p>Vous pouvez désactiver la personnalisation dans <a href="https://myadcenter.google.com/">Mes préférences publicitaires Google</a>, gérer les cookies dans votre navigateur et consulter <a href="https://policies.google.com/technologies/partner-sites?hl=fr">les informations de Google sur les sites partenaires</a>.</p>
    <h2>Accès, correction et suppression</h2><p>Pour demander l’accès à vos informations, leur rectification, leur suppression ou vous opposer à leur utilisation, contactez NGUEKI Moise Donald à ${mail('moise@ndaoo.com')} en précisant la demande concernée.</p><h2>Vos choix publicitaires</h2><p>Vous pouvez modifier la personnalisation dans <a href="https://myadcenter.google.com/">Mes préférences publicitaires Google</a>. Google et ses partenaires peuvent utiliser des cookies pour sélectionner les annonces à partir de vos visites sur ce site et sur d’autres sites. Désactiver la personnalisation peut laisser apparaître des annonces choisies selon le contexte. Pour les fournisseurs tiers, consultez aussi <a href="https://optout.aboutads.info/">les options de la Digital Advertising Alliance</a>. Vérifiez vos choix sur chaque appareil et après avoir supprimé les cookies.</p><h2>Cookies et données du navigateur</h2><p>Les paramètres de votre navigateur permettent de consulter et de supprimer les cookies existants ou de bloquer certains cookies tiers. Cette suppression peut aussi effacer des préférences. Le choix FR ou EN utilise le stockage de session du navigateur. Une nouvelle session revient au français. Cette préférence est indépendante des réglages publicitaires de Google. Les fournisseurs externes appliquent leurs propres règles de confidentialité lorsque vous utilisez leurs services.</p><h2>Retrouver un échange</h2><p>Pour une demande concernant un courriel déjà envoyé, indiquez l’adresse utilisée, la période de l’échange et son objet. Ces informations permettent de retrouver le dossier concerné. Limitez votre message aux éléments utiles et évitez les mots de passe et les pièces sensibles. Vous pouvez demander une correction ou une suppression auprès de moise@ndaoo.com, ainsi que des précisions sur la conservation des informations liées à votre demande.</p></article>`);
  const urls=['/',...files.keys()];
  files.set('/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')+'</urlset>');
  files.set('/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
  return files;
}

export default function editorial() {
 let headerEntry; let building=false;
  return {
    name:'ndaoo-editorial',
    configResolved(config){building=config.command==="build";},
    buildStart() { if(building) headerEntry = this.emitFile({type:"chunk",id:"src/editorial-header.jsx"}); },
    configureServer(server) {
      server.middlewares.use((req,res,next)=>{
        const path=req.url.split('?')[0];
        if(path==='/' || !/^\/(blog|services|secteurs|a-propos|confidentialite|mentions-legales|sitemap|robots)/.test(path)) return next();
        const files=buildPages();
        const body=files.get(path) ?? files.get(path+'/');
        if(!body) return next();
        const type=path.endsWith('.xml')?'application/xml':path.endsWith('.txt')?'text/plain':'text/html';
        res.setHeader('Content-Type',type+'; charset=utf-8');
        res.end(body);
      });
    },
    generateBundle(){
      for(const [path,original] of buildPages()){
        let source=original;
        if(path.endsWith("/")) source=source.replace(/<div class="site-top">[\s\S]*?<\/header>/, '<div id="shared-header"></div>').replace(/<script>[\s\S]*?<\/script>/, "").replace("</body>", '<script type="module" src="/'+this.getFileName(headerEntry)+'"></script></body>');
        const fileName=path.slice(1)+(path.endsWith('/')?'index.html':'');
        this.emitFile({type:'asset',fileName,source});
      }
    }
  };
}