"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            <span className="font-bold text-lg text-[#1a4731] leading-tight">
              Factura Clara<br className="hidden sm:block" />
              <span className="text-[#40916c] font-normal text-sm"> Energía</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#como-funciona" className="text-sm text-gray-600 hover:text-[#1a4731] transition-colors">
              Cómo funciona
            </a>
            <a href="#para-quien" className="text-sm text-gray-600 hover:text-[#1a4731] transition-colors">
              Para quién
            </a>
            <a href="#precio" className="text-sm text-gray-600 hover:text-[#1a4731] transition-colors">
              Precio
            </a>
            <a href="#preguntas" className="text-sm text-gray-600 hover:text-[#1a4731] transition-colors">
              Preguntas
            </a>
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#formulario"
              className="bg-[#1a4731] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#2d6a4f] transition-colors"
            >
              Revisar mi factura
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-[#1a4731]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-3">
            <a href="#como-funciona" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-600 py-2">Cómo funciona</a>
            <a href="#para-quien" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-600 py-2">Para quién</a>
            <a href="#precio" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-600 py-2">Precio</a>
            <a href="#preguntas" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-600 py-2">Preguntas</a>
            <a
              href="#formulario"
              onClick={() => setMenuOpen(false)}
              className="block bg-[#1a4731] text-white px-5 py-3 rounded-lg text-sm font-semibold text-center mt-2"
            >
              Revisar mi factura
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
