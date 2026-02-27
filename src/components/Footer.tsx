import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-[family-name:var(--font-barlow)] text-white font-bold text-lg tracking-wide">
                A.G. PRESS SRL
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Da oltre 40 anni specializzati nello stampaggio a caldo e nella
              lavorazione meccanica di precisione di ottone, alluminio e acciaio.
            </p>
            {/* Certification badge */}
            <div className="flex items-center gap-3">
              <div className="border border-slate-600 rounded px-3 py-1.5 flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 12l2 2 4-4" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="text-xs font-[family-name:var(--font-barlow)] font-semibold tracking-wide text-slate-300">
                  ISO 9001:2015
                </span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-[family-name:var(--font-barlow)] font-bold text-sm tracking-[0.15em] uppercase text-white mb-4">
              Navigazione
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/chi-siamo", label: "Chi Siamo" },
                { href: "/produzione", label: "Produzione" },
                { href: "/servizi", label: "Servizi" },
                { href: "/contatti", label: "Contatti" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-orange-500 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-[family-name:var(--font-barlow)] font-bold text-sm tracking-[0.15em] uppercase text-white mb-4">
              Servizi
            </h3>
            <ul className="space-y-2.5">
              {[
                "Stampaggio a Caldo",
                "Costruzione Stampi",
                "Lavorazioni Meccaniche",
                "Progettazione Prodotto",
                "Trattamenti Termici",
              ].map((item) => (
                <li key={item} className="text-sm text-slate-400">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-[family-name:var(--font-barlow)] font-bold text-sm tracking-[0.15em] uppercase text-white mb-4">
              Contatti
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-sm text-slate-400">
                  Via Ernesto Capra 11<br />
                  28891 Cesara (VB), Italia
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-orange-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a href="tel:+390323827052" className="text-sm text-slate-400 hover:text-sky-500 transition-colors">
                  +39 0323 827 052
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-orange-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
                </svg>
                <a href="mailto:info@agpress-srl.it" className="text-sm text-slate-400 hover:text-sky-500 transition-colors">
                  info@agpress-srl.it
                </a>
              </li>
              <li className="text-xs text-slate-500 mt-2">
                Lun – Ven: 8:00 – 18:00
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} A.G. Press Srl — P.IVA 01325170031. Tutti i diritti riservati.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-500 transition-colors" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-500 transition-colors" aria-label="Facebook">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
