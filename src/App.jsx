import { useEffect } from 'react';
import TopBar from './components/TopBar.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Problem from './components/Problem.jsx';
import Phases from './components/Phases.jsx';
import Services from './components/Services.jsx';
import Industries from './components/Industries.jsx';
import Insights from './components/Insights.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { LangProvider } from './i18n.jsx';
import useReveal from './useReveal.js';

export default function App() {
  useReveal();
  useEffect(() => {
    if (location.hash === '#contact') document.getElementById('contact')?.scrollIntoView();
  }, []);
  return (
    <LangProvider>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Services />
        <Industries />
        <Problem />
        <Phases />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  );
}