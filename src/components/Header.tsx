"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/chi-siamo", label: "Chi Siamo" },
  { href: "/produzione", label: "Produzione" },
  { href: "/servizi", label: "Servizi" },
  { href: "/contatti", label: "Contatti" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-slate-900 sticky top-0 z-50">
      {/* Top accent stripe */}
      <div className="hazard-stripe h-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-orange-500 rounded flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <span className="font-[family-name:var(--font-barlow)] text-white font-bold text-xl tracking-wide">
                A.G. PRESS
              </span>
              <span className="hidden sm:block text-slate-400 text-[10px] font-[family-name:var(--font-barlow)] tracking-[0.2em] uppercase leading-none">
                Stampaggio a Caldo dal 1990
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-[family-name:var(--font-barlow)] text-sm font-semibold tracking-wide uppercase text-slate-300 hover:text-orange-500 px-3 py-2 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contatti"
              className="ml-3 bg-orange-500 hover:bg-orange-600 text-white font-[family-name:var(--font-barlow)] font-bold text-sm uppercase tracking-wide px-5 py-2 rounded transition-colors duration-200"
            >
              Preventivo
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-slate-300 hover:text-white p-2"
            aria-label="Menu"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block font-[family-name:var(--font-barlow)] text-sm font-semibold tracking-wide uppercase text-slate-300 hover:text-orange-500 px-3 py-2 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contatti"
              onClick={() => setMobileOpen(false)}
              className="block mt-2 bg-orange-500 hover:bg-orange-600 text-white font-[family-name:var(--font-barlow)] font-bold text-sm uppercase tracking-wide px-4 py-2.5 rounded text-center transition-colors"
            >
              Richiedi Preventivo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
