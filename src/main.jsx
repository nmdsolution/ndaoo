import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
let saved = null;
try { saved = sessionStorage.getItem('ndaoo-lang'); } catch { /* stockage indisponible */ }
// Le HTML prérendu est en français : on l'hydrate tel quel, sinon on le remplace.
if (root.hasChildNodes() && (saved === null || saved === 'fr')) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
