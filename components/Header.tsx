// src/components/Header.tsx

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const navItemsRef = useRef<HTMLLIElement[]>([]);
  navItemsRef.current = [];

  const handleScrollTo = (target: string) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      if (target === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.querySelector(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 400);
  };

  const navItems = [
    { label: 'Education', target: '#education' },
    { label: 'Experience', target: '#experience' },
    { label: 'Skills', target: '#skills' },
    { label: 'Projects', target: '#projects' },
    { label: 'Resume', target: '/Tauheed_Akbar_Resume.pdf', isExternal: true },
  ];

  useEffect(() => {
    const navElement = mobileNavRef.current;
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.timeline()
        .to(navElement, { autoAlpha: 1, duration: 0.3 })
        .from(navItemsRef.current, {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: 'power2.out'
        });
    } else {
      document.body.style.overflow = '';
      gsap.to(navElement, { autoAlpha: 0, duration: 0.3 });
    }
  }, [isMenuOpen]);
  
  const addToRefs = (el: HTMLLIElement | null) => {
    if (el && !navItemsRef.current.includes(el)) {
        navItemsRef.current.push(el);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 p-6 md:p-8">
      <div className="container mx-auto flex justify-between items-center">
        <button 
          onClick={() => handleScrollTo('#top')} 
          className="group text-left transition-colors duration-300 z-[100]"
        >
          <div className={`text-xs font-light tracking-wider ${isMenuOpen ? 'text-gray-400' : 'text-gray-400 group-hover:text-[--color-accent-khaki]'}`}>
            coded by
          </div>
          <div className={`font-bold text-lg tracking-wider ${isMenuOpen ? 'text-[--primary-text]' : 'text-[--primary-text] group-hover:text-[--color-accent-khaki]'}`}>
            TAUHEED AKBAR
          </div>
        </button>

        {/* --- Desktop Navigation --- */}
        {/* THE FIX: Re-instated the desktop navigation by removing 'hidden' */}
        <nav className="hidden md:flex items-center">
          <ul className="flex items-center space-x-6 md:space-x-8 text-sm font-medium">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.isExternal ? (
                  <a href={item.target} target="_blank" rel="noopener noreferrer" className="text-[--color-primary-text] hover:text-[--color-accent-khaki] transition-colors duration-300">
                    {item.label}
                  </a>
                ) : (
                  <button onClick={() => handleScrollTo(item.target)} className="text-[--color-primary-text] hover:text-[--color-accent-khaki] transition-colors duration-300">
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* --- Mobile Navigation & Hamburger Button --- */}
        <button 
          className={`hamburger-button md:hidden ${isMenuOpen ? 'is-active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
        <div ref={mobileNavRef} className="mobile-nav-overlay md:hidden">
          <nav className="flex items-center justify-center h-full">
            <ul className="flex flex-col items-center space-y-8 text-2xl font-medium">
              {navItems.map((item) => (
                <li key={item.label} ref={addToRefs}>
                  {item.isExternal ? (
                    <a href={item.target} target="_blank" rel="noopener noreferrer" className="text-[--color-primary-text] hover:text-[--color-accent-khaki] transition-colors duration-300">
                      {item.label}
                    </a>
                  ) : (
                    <button onClick={() => handleScrollTo(item.target)} className="text-[--color-primary-text] hover:text-[--color-accent-khaki] transition-colors duration-300">
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;