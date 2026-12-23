// Prérend l'accueil : injecte le HTML rendu de <App/> dans dist/index.html (après `vite build`).
// Un build SSR garantit les mêmes URL d'images (hachées) que le build client.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const outDir = 'node_modules/.cache/ndaoo-ssr';
await build({
  configFile: false,
  plugins: [react()],
  logLevel: 'error',
  build: { ssr: 'src/prerender-entry.jsx', outDir, emptyOutDir: true, copyPublicDir: false, rollupOptions: { output: { format: 'esm', entryFileNames: 'entry.mjs' } } },
});
const { renderHome } = await import(pathToFileURL(path.resolve(outDir, 'entry.mjs')).href);
const html = renderHome();
const file = 'dist/index.html';
const source = fs.readFileSync(file, 'utf8');
if (!source.includes('<div id="root"></div>')) throw Error('racine #root vide introuvable');
fs.writeFileSync(file, source.replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>'));
console.log('accueil prérendu :', html.length, 'octets');
