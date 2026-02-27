import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Chi Siamo",
  description:
    "Scopri la storia di A.G. Press: oltre 40 anni di esperienza nello stampaggio a caldo e lavorazione metalli a Cesara (VB).",
};

export default function ChiSiamo() {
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
              La Nostra Azienda
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-barlow)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Chi Siamo
          </h1>
          <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
            Una storia di tradizione, innovazione e passione per la lavorazione dei metalli
            che dura da oltre sessant&apos;anni.
          </p>
        </div>
      </section>

      {/* Company overview */}
      <section className="py-16 sm:py-20 bg-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-6">
                Tradizione e Innovazione
                <span className="text-orange-500"> dal 1960</span>
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  La storia di A.G. Press affonda le radici negli anni &apos;60, quando
                  Falda e Anchisi fondò l&apos;attività pionieristica nel campo dello
                  stampaggio a caldo. Da allora, l&apos;azienda ha costantemente investito
                  in tecnologia e competenze, mantenendo viva la tradizione grazie a
                  collaboratori che fanno parte dello staff fin dall&apos;inizio.
                </p>
                <p>
                  Nel 1990 nasce ufficialmente A.G. Press Srl, che nel 1995 acquisisce
                  Falda e Anchisi, consolidando la propria posizione nel mercato dello
                  stampaggio a caldo e della lavorazione meccanica di precisione.
                </p>
                <p>
                  Oggi, sotto la guida di Luca e Laura Giacobini, l&apos;azienda continua
                  a coniugare l&apos;esperienza decennale con la ricerca continua di
                  soluzioni innovative, rispondendo alle esigenze di un mercato in
                  costante evoluzione.
                </p>
              </div>
            </div>

            {/* Key figures */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "1960", label: "Anno di Fondazione", sub: "Falda e Anchisi" },
                { value: "12.000", label: "m² Superficie", sub: "Area produttiva" },
                { value: "5", label: "Impianti", sub: "200–400 tonnellate" },
                { value: "ISO", label: "9001:2015", sub: "Certificazione qualità" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white border border-slate-200 rounded-[5px] p-5 text-center"
                >
                  <div className="tech-number text-2xl text-orange-500 mb-1">
                    {item.value}
                  </div>
                  <div className="font-[family-name:var(--font-barlow)] text-sm font-bold text-slate-800">
                    {item.label}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="hazard-stripe w-8 h-1 rounded-full" />
            <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
              I Nostri Valori
            </h2>
          </div>
          <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-10">
            Cosa ci Distingue
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                title: "Qualità Certificata",
                desc: "Il nostro sistema di gestione qualità ISO 9001:2015 garantisce standard elevati in ogni fase della produzione, dalla materia prima al prodotto finito.",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 15l-3 3m0 0l-3-3m3 3V3m12 9a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path d="M9 12l2 2 4-4" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                ),
              },
              {
                title: "Esperienza e Tradizione",
                desc: "Oltre 60 anni di know-how nella lavorazione dei metalli, tramandato attraverso generazioni di professionisti appassionati e competenti.",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                ),
              },
              {
                title: "Innovazione Continua",
                desc: "Investiamo costantemente in macchinari all'avanguardia e formazione del personale per offrire soluzioni sempre più efficienti e precise.",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
              },
            ].map((value) => (
              <div
                key={value.title}
                className="card-stamped bg-slate-50 rounded-[5px] p-6"
              >
                <div className="text-orange-500 mb-3">{value.icon}</div>
                <h4 className="font-[family-name:var(--font-barlow)] text-lg font-bold text-slate-800 mb-2">
                  {value.title}
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-20 bg-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="hazard-stripe w-8 h-1 rounded-full" />
            <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
              La Nostra Storia
            </h2>
          </div>
          <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-10">
            Tappe Fondamentali
          </h3>

          <div className="space-y-0">
            {[
              { year: "Anni '60", text: "Fondazione di Falda e Anchisi, pionieri dello stampaggio a caldo con le prime presse industriali." },
              { year: "Anni '70", text: "Espansione con nuove tecnologie di pressatura che migliorano la qualità della produzione." },
              { year: "Anni '80", text: "Introduzione della produzione di fori interni tramite stampaggio a caldo, innovazione di processo." },
              { year: "1990", text: "Fondazione ufficiale di A.G. Press Srl con nuovi impianti e tecnologie all'avanguardia." },
              { year: "1995", text: "Acquisizione di Falda e Anchisi: consolidamento della posizione di mercato." },
              { year: "2004", text: "Nasce Alutech, consociata dedicata alla produzione di prodotti finiti dal design alla consegna." },
              { year: "2005", text: "Ottenimento della certificazione ISO 9001, a conferma dell'impegno per la qualità." },
              { year: "2009", text: "Sviluppo innovativo di rubinetteria da cucina in alluminio priva di piombo." },
              { year: "2012", text: "Espansione internazionale con la creazione di A.G. Press Africa." },
              { year: "2014", text: "Significativi investimenti nel reparto torneria con nuovi CNC di ultima generazione." },
              { year: "2020", text: "Celebrazione del 30° anniversario di A.G. Press Srl." },
            ].map((m, i) => (
              <div
                key={m.year}
                className="flex items-stretch border-l-2 border-slate-200 ml-6 group"
              >
                {/* Dot */}
                <div className="relative -ml-[9px] mt-6">
                  <div className="w-4 h-4 bg-orange-500 rounded-full border-2 border-white shadow-sm" />
                </div>

                <div className="pl-6 pb-8 pt-4">
                  <span className="tech-number text-base text-orange-500">{m.year}</span>
                  <p className="text-sm text-slate-600 mt-1 max-w-lg">{m.text}</p>
                </div>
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
            Vuoi Conoscerci Meglio?
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Visita il nostro stabilimento a Cesara o contattaci per discutere il tuo prossimo progetto.
          </p>
          <Link
            href="/contatti"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-[family-name:var(--font-barlow)] font-bold text-sm uppercase tracking-wide px-8 py-3 rounded transition-colors"
          >
            Contattaci
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor">
              <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
