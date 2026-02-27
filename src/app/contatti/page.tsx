"use client";

import type { FormEvent } from "react";
import { useState } from "react";

export default function Contatti() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Page header */}
      <section className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 to-slate-900" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex items-center gap-4 mb-4">
            <div className="hazard-stripe w-8 h-1 rounded-full" />
            <span className="font-[family-name:var(--font-barlow)] text-xs font-semibold tracking-[0.2em] uppercase text-orange-400">
              Parliamone
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-barlow)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Contattaci
          </h1>
          <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
            Siamo a disposizione per analizzare le vostre esigenze e proporre soluzioni
            ottimizzate. Rispondiamo entro 24 ore lavorative.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="py-16 sm:py-20 bg-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-slate-200 rounded-[5px] p-6 sm:p-8">
                <h2 className="font-[family-name:var(--font-barlow)] text-xl font-bold text-slate-800 mb-6">
                  Richiedi un Preventivo
                </h2>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg viewBox="0 0 24 24" className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 12l2 2 4-4" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                    </div>
                    <h3 className="font-[family-name:var(--font-barlow)] text-lg font-bold text-slate-800 mb-2">
                      Messaggio Inviato!
                    </h3>
                    <p className="text-sm text-slate-500">
                      Grazie per averci contattato. Vi risponderemo entro 24 ore lavorative.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Nome *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full border border-slate-300 rounded px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                          placeholder="Mario"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Cognome *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full border border-slate-300 rounded px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                          placeholder="Rossi"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Azienda
                      </label>
                      <input
                        type="text"
                        className="w-full border border-slate-300 rounded px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                        placeholder="Nome azienda"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          className="w-full border border-slate-300 rounded px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                          placeholder="mario@azienda.it"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Telefono
                        </label>
                        <input
                          type="tel"
                          className="w-full border border-slate-300 rounded px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                          placeholder="+39 ..."
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Servizio di Interesse
                      </label>
                      <select className="w-full border border-slate-300 rounded px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white">
                        <option value="">Seleziona un servizio</option>
                        <option value="stampaggio">Stampaggio a Caldo</option>
                        <option value="lavorazioni">Lavorazioni Meccaniche</option>
                        <option value="stampi">Costruzione Stampi</option>
                        <option value="progettazione">Progettazione Prodotto</option>
                        <option value="conto-terzi">Lavorazioni Conto Terzi</option>
                        <option value="altro">Altro</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Messaggio *
                      </label>
                      <textarea
                        required
                        rows={5}
                        className="w-full border border-slate-300 rounded px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors resize-none"
                        placeholder="Descrivete il vostro progetto, i materiali richiesti, le quantità e le tempistiche desiderate..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Allegato (disegno tecnico, specifica)
                      </label>
                      <div className="border border-dashed border-slate-300 rounded px-4 py-6 text-center hover:border-orange-400 transition-colors cursor-pointer">
                        <svg viewBox="0 0 24 24" className="w-6 h-6 text-slate-400 mx-auto mb-2" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                        </svg>
                        <p className="text-xs text-slate-500">
                          Trascina un file o <span className="text-orange-500 font-medium">sfoglia</span>
                        </p>
                        <p className="text-xs text-slate-400 mt-1">PDF, DWG, STEP, IGES (max 10MB)</p>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-[family-name:var(--font-barlow)] font-bold text-sm uppercase tracking-wide px-8 py-3 rounded transition-colors duration-200"
                    >
                      Invia Richiesta
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact info sidebar */}
            <div className="lg:col-span-2 space-y-5">
              {/* Info card */}
              <div className="bg-white border border-slate-200 rounded-[5px] p-6">
                <h3 className="font-[family-name:var(--font-barlow)] text-lg font-bold text-slate-800 mb-5">
                  Informazioni di Contatto
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-orange-500/10 rounded flex items-center justify-center shrink-0 mt-0.5">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-700">Sede</div>
                      <div className="text-sm text-slate-500 mt-0.5">
                        Via Ernesto Capra 11<br />
                        28891 Cesara (VB), Italia
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-orange-500/10 rounded flex items-center justify-center shrink-0 mt-0.5">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-700">Telefono</div>
                      <a href="tel:+390323827052" className="text-sm text-sky-600 hover:text-sky-700 mt-0.5 block transition-colors">
                        +39 0323 827 052
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-orange-500/10 rounded flex items-center justify-center shrink-0 mt-0.5">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <path d="M22 6l-10 7L2 6" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-700">Email</div>
                      <a href="mailto:info@agpress-srl.it" className="text-sm text-sky-600 hover:text-sky-700 mt-0.5 block transition-colors">
                        info@agpress-srl.it
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-orange-500/10 rounded flex items-center justify-center shrink-0 mt-0.5">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-700">Orari</div>
                      <div className="text-sm text-slate-500 mt-0.5">
                        Lunedì – Venerdì<br />
                        8:00 – 18:00
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-orange-500/10 rounded flex items-center justify-center shrink-0 mt-0.5">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="M7 15h0M2 9.5h20" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-700">Fax</div>
                      <div className="text-sm text-slate-500 mt-0.5">
                        +39 0323 827 107
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-white border border-slate-200 rounded-[5px] overflow-hidden">
                <div className="bg-slate-100 h-48 flex items-center justify-center relative">
                  <div className="text-center">
                    <svg viewBox="0 0 24 24" className="w-8 h-8 text-slate-400 mx-auto mb-2" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <p className="text-sm font-medium text-slate-600">Cesara (VB), Italia</p>
                    <p className="text-xs text-slate-400 mt-1">Lago d&apos;Orta, Piemonte</p>
                  </div>
                </div>
                <div className="p-4">
                  <a
                    href="https://maps.google.com/?q=Via+Ernesto+Capra+11+28891+Cesara+VB+Italy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-sky-600 hover:text-sky-700 font-medium transition-colors"
                  >
                    Apri in Google Maps
                    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 12L12 4M12 4H6M12 4v6" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Quick info */}
              <div className="bg-slate-800 rounded-[5px] p-5">
                <h4 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-wide uppercase text-white mb-3">
                  Dati Aziendali
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Ragione Sociale</span>
                    <span className="text-white font-medium">A.G. Press Srl</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">P.IVA</span>
                    <span className="text-white font-medium">01325170031</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Certificazione</span>
                    <span className="text-white font-medium">ISO 9001:2015</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
