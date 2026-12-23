import fs from 'node:fs';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { posts } from './src/posts.js';
import { links, legal } from './src/navigation.js';

const origin='https://www.ndaoo.com';
const read=path=>fs.readFileSync('dist'+path,'utf8');
const xml=new JSDOM(read('/sitemap.xml'),{contentType:'application/xml'});
const urls=new Set(Array.from(xml.window.document.querySelectorAll('loc'),el=>el.textContent));
assert.equal(urls.size,new Set(["/",...links.map(l=>l[0]),...legal.map(l=>l[0])]).size+posts.length);
for(const [path] of [...links,...legal]) assert(urls.has(origin+path));
for(const url of urls){
  const path=new URL(url).pathname;
  const doc=new JSDOM(read(path+'index.html'),{url}).window.document;
  assert.equal(doc.querySelector('[rel=canonical]').href,url);
  const ads=doc.querySelectorAll('script[src*="adsbygoogle.js?client=ca-pub-4889779736004771"]');
  assert.equal(ads.length,1,'AdSense '+path);
  assert(doc.head.contains(ads[0]),'AdSense hors head '+path);
  assert(!doc.querySelector('meta[name=robots][content*=noindex]'),'noindex '+path);
  if(path==='/'){ assert(doc.getElementById('root').textContent.trim().split(/\s+/).length>300,'accueil non prérendu'); continue; }
  assert.equal(doc.querySelectorAll('h1').length,1);
  for(const a of doc.links){
    if(a.origin!==origin) continue;
    assert(urls.has(origin+a.pathname),a.href);
    if(a.hash && a.pathname===path) assert(doc.getElementById(a.hash.slice(1)));
  }
}
assert(read('/robots.txt').includes(origin+'/sitemap.xml'));
assert(read('/ads.txt').includes('pub-4889779736004771'));
console.log(urls.size,'URLs verified');