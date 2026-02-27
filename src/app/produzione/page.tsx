import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Produzione",
  description:
    "Capacità produttive di A.G. Press: stampaggio a caldo, lavorazioni meccaniche CNC, costruzione stampi e trattamenti termici.",
};

export default function Produzione() {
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
              Capacità Produttive
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-barlow)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Produzione
          </h1>
          <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
            Impianti all&apos;avanguardia, processi certificati e una profonda competenza
            tecnica al servizio della qualità.
          </p>
        </div>
      </section>

      {/* Hot Molding */}
      <section className="py-16 sm:py-20 bg-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-4 mb-3">
                <div className="hazard-stripe w-8 h-1 rounded-full" />
                <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
                  Processo Principale
                </h2>
              </div>
              <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-6">
                Stampaggio a Caldo
              </h3>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Lo stampaggio a caldo è il cuore della nostra produzione. Rispetto
                  ad altri processi come la fusione, consente di ottenere
                  <strong> caratteristiche meccaniche e aspetti superficiali
                  qualitativamente superiori</strong>, con una percentuale di scarto
                  significativamente inferiore.
                </p>
                <p>
                  Operiamo con <strong>5 impianti di stampaggio</strong> con capacità
                  da 200 a 400 tonnellate, in grado di gestire produzioni di diverse
                  dimensioni e complessità. Le barre di ottone in diverse leghe e
                  diametri vengono tagliate in pezzi con 4 taglierine automatiche.
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              {[
                { value: "5", label: "Impianti di stampaggio" },
                { value: "200–400", label: "Tonnellate capacità" },
                { value: "4", label: "Taglierine automatiche" },
                { value: "<2%", label: "Scarto medio" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white border border-slate-200 rounded-[5px] p-4 text-center"
                >
                  <div className="tech-number text-xl text-orange-500 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="hazard-stripe w-8 h-1 rounded-full" />
            <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
              Reparti Produttivi
            </h2>
          </div>
          <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-10">
            I Nostri Reparti
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Tranciatura",
                desc: "Macchine automatiche per grandi produzioni e sistemi a giostra gestiti dall'operatore per lotti più piccoli dove è richiesta maggiore precisione. Sabbiatura opzionale con microsfere d'acciaio per la rimozione di oli e residui di stampaggio.",
                specs: ["Macchine automatiche", "Sistemi a giostra", "Sabbiatura con microsfere"],
              },
              {
                title: "Lavorazioni Meccaniche",
                desc: "Reparto attrezzato con transfer robotizzati, torni CNC e centri di lavoro a 5 assi con isola robotizzata per lavorazioni in un'unica fase. Lavorazioni di ottone, alluminio, acciaio e materie plastiche.",
                specs: ["Transfer robotizzati", "Torni CNC", "Centro lavoro 5 assi"],
              },
              {
                title: "Costruzione Stampi",
                desc: "Ufficio tecnico con sistemi CAD/CAM per modellazione solida 3D. Centri di fresatura CNC e macchine a erosione a filo per la costruzione di stampi con la massima precisione.",
                specs: ["CAD/CAM 3D", "Fresatura CNC", "Erosione a filo"],
              },
              {
                title: "Trattamenti Termici",
                desc: "Forni dedicati per trattamenti termici e tempra, per conferire ai componenti le proprietà meccaniche richieste dalle specifiche applicazioni.",
                specs: ["Forni dedicati", "Tempra", "Controllo proprietà"],
              },
            ].map((dept) => (
              <div
                key={dept.title}
                className="card-stamped bg-slate-50 rounded-[5px] p-6"
              >
                <h4 className="font-[family-name:var(--font-barlow)] text-xl font-bold text-slate-800 mb-3">
                  {dept.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {dept.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {dept.specs.map((spec) => (
                    <span
                      key={spec}
                      className="inline-block bg-white text-slate-600 text-xs font-medium px-2.5 py-1 rounded border border-slate-200"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Capabilities Table */}
      <section className="py-16 sm:py-20 bg-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="hazard-stripe w-8 h-1 rounded-full" />
            <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
              Specifiche Tecniche
            </h2>
          </div>
          <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-10">
            Macchinari e Capacità
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Machines table */}
            <div className="bg-white rounded-[5px] border border-slate-200 overflow-hidden">
              <div className="bg-slate-800 px-5 py-3">
                <h4 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-wide uppercase text-white">
                  Parco Macchine
                </h4>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { machine: "Presse per stampaggio a caldo", detail: "200–400 t, 5 impianti" },
                  { machine: "Taglierine automatiche", detail: "4 unità, multi-diametro" },
                  { machine: "Transfer robotizzati", detail: "Torneria automatizzata" },
                  { machine: "Torni CNC", detail: "Multi-asse, alta precisione" },
                  { machine: "Centro lavoro 5 assi", detail: "Con isola robotizzata" },
                  { machine: "Centri fresatura CNC", detail: "Per costruzione stampi" },
                  { machine: "Macchine erosione a filo", detail: "Alta precisione" },
                  { machine: "Forni trattamento termico", detail: "Tempra e rinvenimento" },
                ].map((row) => (
                  <div key={row.machine} className="flex items-center justify-between px-5 py-3">
                    <span className="text-sm font-medium text-slate-700">{row.machine}</span>
                    <span className="text-xs text-slate-400 text-right">{row.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials table */}
            <div className="bg-white rounded-[5px] border border-slate-200 overflow-hidden">
              <div className="bg-slate-800 px-5 py-3">
                <h4 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-wide uppercase text-white">
                  Materiali Lavorati
                </h4>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { material: "Ottone", detail: "Diverse leghe certificate, barre multi-diametro" },
                  { material: "Alluminio", detail: "Stampaggio a caldo, componenti ingegneristici" },
                  { material: "Acciaio", detail: "Lavorazioni meccaniche su specifica" },
                  { material: "Materie plastiche", detail: "Lavorazioni per conto terzi" },
                ].map((row) => (
                  <div key={row.material} className="flex items-start justify-between px-5 py-3 gap-4">
                    <span className="text-sm font-medium text-slate-700 whitespace-nowrap">{row.material}</span>
                    <span className="text-xs text-slate-400 text-right">{row.detail}</span>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div className="bg-slate-800 px-5 py-3 mt-0">
                <h4 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-wide uppercase text-white">
                  Certificazioni
                </h4>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { cert: "ISO 9001:2015", detail: "Sistema gestione qualità" },
                  { cert: "Materie prime certificate", detail: "Tracciabilità completa" },
                  { cert: "Controllo qualità", detail: "Su tutti i reparti produttivi" },
                ].map((row) => (
                  <div key={row.cert} className="flex items-center justify-between px-5 py-3">
                    <div className="flex items-center gap-2">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 text-sky-500" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 12l2 2 4-4" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                      <span className="text-sm font-medium text-slate-700">{row.cert}</span>
                    </div>
                    <span className="text-xs text-slate-400">{row.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process flow */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="hazard-stripe w-8 h-1 rounded-full" />
            <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
              Processo Produttivo
            </h2>
          </div>
          <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-10">
            Dal Progetto al Prodotto Finito
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { step: "01", title: "Progettazione", desc: "Analisi disegni e modellazione CAD/CAM 3D" },
              { step: "02", title: "Costruzione Stampo", desc: "Fresatura CNC ed erosione a filo" },
              { step: "03", title: "Stampaggio", desc: "Stampaggio a caldo con presse 200–400t" },
              { step: "04", title: "Lavorazione", desc: "Tranciatura, tornitura e finitura CNC" },
              { step: "05", title: "Controllo", desc: "Verifica qualità e spedizione" },
            ].map((item, i) => (
              <div key={item.step} className="relative">
                <div className="bg-slate-50 border border-slate-200 rounded-[5px] p-5 h-full">
                  <div className="tech-number text-3xl text-orange-500/20 mb-2">
                    {item.step}
                  </div>
                  <h4 className="font-[family-name:var(--font-barlow)] text-base font-bold text-slate-800 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
                {/* Arrow between steps */}
                {i < 4 && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <svg viewBox="0 0 12 12" className="w-5 h-5 text-orange-500">
                      <path d="M2 6h8M7 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          <h2 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-white mb-3">
            Hai Bisogno di Componenti su Misura?
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Il nostro ufficio tecnico è a disposizione per analizzare le vostre specifiche
            e proporre la soluzione produttiva ottimale.
          </p>
          <Link
            href="/contatti"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-[family-name:var(--font-barlow)] font-bold text-sm uppercase tracking-wide px-8 py-3 rounded transition-colors"
          >
            Richiedi Preventivo
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor">
              <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
