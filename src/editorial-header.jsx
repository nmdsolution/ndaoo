import React from 'react';
import {createRoot} from 'react-dom/client';
import Header from './components/Header.jsx';
import TopBar from './components/TopBar.jsx';
import {LangProvider} from './i18n.jsx';
createRoot(document.getElementById('shared-header')).render(<LangProvider navigationOnly><TopBar/><Header/></LangProvider>);
