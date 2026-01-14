import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { useDarkMode } from './hooks/useDarkMode';
export function App() {
  const {
    isDark,
    toggle
  } = useDarkMode();
  return <div className="min-h-screen bg-white dark:bg-dark-bg text-black dark:text-white selection:bg-electric-blue selection:text-white transition-colors duration-0">
      <Navigation isDark={isDark} onToggleDark={toggle} />
      <main>
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
    </div>;
}