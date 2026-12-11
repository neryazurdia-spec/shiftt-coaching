'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui';

const NAV_LINKS = [
  { label: 'Plan SHIFTT', href: '#plan' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Contacto', href: '#contacto' },
] as const;

const CALENDAR = 'https://calendar.app.google/4Be7DMWFuFzKJqDv7';

/**
 * Nav — barra fija de vidrio oscuro. Se vuelve más opaca al bajar.
 * En desktop muestra las secciones; en < 768px, hamburguesa con menú vertical.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(10,10,10,0.82)' : 'rgba(10,10,10,0.55)',
        backdropFilter: 'blur(14px) saturate(1.2)',
        WebkitBackdropFilter: 'blur(14px) saturate(1.2)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="flex items-center gap-8 h-full max-w-[1200px] mx-auto px-6">
        {/* Logo */}
        <a href="#" className="flex flex-col" aria-label="SHIFTT Coaching, inicio">
          <span className="font-display font-bold text-[22px] leading-none text-white">
            SH<span style={{ color: '#1B4ED8' }}>/</span>FTT
          </span>
          <span
            className="font-body uppercase"
            style={{ fontSize: '9px', letterSpacing: '5px', color: '#8B93A1', marginTop: '3px' }}
          >
            COACHING
          </span>
        </a>

        {/* Desktop links + CTA */}
        <div className="hidden md:flex items-center gap-7 ml-auto">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-[#B3B8C2] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <Button variant="primary" href={CALENDAR} target="_blank" className="min-h-[40px] px-4 py-2 text-[13px]">
            Agendar call
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden ml-auto flex flex-col justify-center gap-[5px] w-11 h-11 items-center"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          <span className="block w-6 h-[2px] bg-white" />
          <span className="block w-6 h-[2px] bg-white" />
          <span className="block w-6 h-[2px] bg-white" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden absolute top-16 left-0 right-0 flex flex-col gap-6 px-6 py-8"
          style={{
            backgroundColor: 'rgba(10,10,10,0.92)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display font-medium text-[18px] text-white"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button variant="primary" href={CALENDAR} target="_blank" className="self-start">
            Agendar call
          </Button>
        </div>
      )}
    </nav>
  );
}

export default Nav;
