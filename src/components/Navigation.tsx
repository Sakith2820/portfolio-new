import React, { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
interface NavigationProps {
  isDark: boolean;
  onToggleDark: () => void;
}
export function Navigation({
  isDark,
  onToggleDark
}: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navItems = [{
    name: 'Work',
    href: '#work'
  }, {
    name: 'About',
    href: '#about'
  }, {
    name: 'Contact',
    href: '#contact'
  }];
  return <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-0 border-b-2 border-black dark:border-white ${scrolled ? 'bg-white dark:bg-dark-bg py-4' : 'bg-white dark:bg-dark-bg py-6'}`}>
      <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 flex justify-between items-center">
        <a href="#" className="font-space text-2xl font-bold tracking-tighter hover:text-electric-blue transition-colors duration-0">
          DEV<span className="text-electric-blue">.</span>PORTFOLIO
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map(item => <a key={item.name} href={item.href} className="font-mono text-sm uppercase tracking-widest hover:bg-electric-blue hover:text-white px-2 py-1 transition-colors duration-0">
              {item.name}
            </a>)}

          {/* Dark Mode Toggle */}
          <button onClick={onToggleDark} className="border-2 border-black dark:border-white p-2 hover:bg-electric-blue hover:border-electric-blue hover:text-white transition-colors duration-0" aria-label="Toggle dark mode">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <a href="#contact" className="bg-black dark:bg-white text-white dark:text-black px-6 py-2 font-mono text-sm uppercase hover:bg-electric-blue dark:hover:bg-electric-blue hover:text-white transition-colors duration-0 border-2 border-black dark:border-white hover:border-electric-blue">
            Start Project
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button onClick={onToggleDark} className="border-2 border-black dark:border-white p-2 hover:bg-electric-blue hover:border-electric-blue hover:text-white transition-colors duration-0" aria-label="Toggle dark mode">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="p-2 border-2 border-black dark:border-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors duration-0" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-dark-bg border-b-2 border-black dark:border-white p-4 flex flex-col space-y-4">
          {navItems.map(item => <a key={item.name} href={item.href} className="font-space text-4xl font-bold uppercase hover:text-electric-blue transition-colors duration-0" onClick={() => setIsOpen(false)}>
              {item.name}
            </a>)}
        </div>}
    </nav>;
}