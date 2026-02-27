import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Servizi",
  description:
    "I servizi di A.G. Press: stampaggio a caldo conto terzi, costruzione stampi, lavorazioni meccaniche, progettazione e magazzino semilavorati.",
};

export default function Servizi() {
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
              Cosa Offriamo
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-barlow)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            I Nostri Servizi
          </h1>
          <p className="mt-4 text-slate-400 max-w-2xl leading-relaxed">
            Dal design alla consegna: un partner unico per tutte le esigenze
            di stampaggio e lavorazione metalli.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-16 sm:py-20 bg-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Progettazione Stampi",
                subtitle: "Design e costruzione",
                desc: "Il nostro ufficio tecnico progetta e costruisce stampi per stampaggio a caldo, utilizzando sistemi CAD/CAM per modellazione solida 3D e centri di fresatura CNC ad alta precisione.",
                features: [
                  "Modellazione solida 3D",
                  "Fresatura CNC",
                  "Erosione a filo",
                  "Prototipazione rapida",
                ],
              },
              {
                num: "02",
                title: "Stampaggio Conto Terzi",
                subtitle: "Produzione su specifica",
                desc: "Realizziamo stampaggio a caldo di metalli su specifica del cliente, con impianti da 200 a 400 tonnellate e capacità produttiva per piccole e grandi serie.",
                features: [
                  "Su specifica cliente",
                  "200–400 tonnellate",
                  "Piccole e grandi serie",
                  "Ottone e alluminio",
                ],
              },
              {
                num: "03",
                title: "Progettazione Prodotto",
                subtitle: "Semilavorati metallici",
                desc: "Progettazione di semilavorati metallici ottenuti per stampaggio a caldo, con supporto tecnico completo dalla fase concettuale alla produzione.",
                features: [
                  "Analisi fattibilità",
                  "Ottimizzazione design",
                  "Supporto tecnico",
                  "Dal concept al prodotto",
                ],
              },
              {
                num: "04",
                title: "Lavorazioni Meccaniche",
                subtitle: "Per conto terzi",
                desc: "Eseguiamo lavorazioni meccaniche per conto terzi su disegno o specifica del cliente, su ottone, alluminio, acciaio e materie plastiche.",
                features: [
                  "Tornitura CNC",
                  "Fresatura 5 assi",
                  "Multi-materiale",
                  "Transfer robotizzati",
                ],
              },
              {
                num: "05",
                title: "Trattamenti Termici",
                subtitle: "Tempra e rinvenimento",
                desc: "Trattamenti termici con forni dedicati per conferire le proprietà meccaniche richieste: durezza, resistenza e tenacità ottimali.",
                features: [
                  "Tempra",
                  "Rinvenimento",
                  "Controllo proprietà",
                  "Forni dedicati",
                ],
              },
              {
                num: "06",
                title: "Magazzino Semilavorati",
                subtitle: "Distribuzione flessibile",
                desc: "Manteniamo un magazzino di semilavorati disponibili anche in piccole quantità, per garantire flessibilità e tempi di consegna rapidi.",
                features: [
                  "Disponibilità immediata",
                  "Piccoli quantitativi",
                  "Consegne rapide",
                  "Gestione scorte",
                ],
              },
            ].map((service) => (
              <div
                key={service.num}
                className="bg-white border border-slate-200 rounded-[5px] p-6 hover:border-orange-300 hover:shadow-sm transition-all duration-300 group relative overflow-hidden"
              >
                {/* Number watermark */}
                <div className="absolute top-3 right-4 tech-number text-5xl text-slate-100 group-hover:text-orange-100 transition-colors">
                  {service.num}
                </div>

                <div className="relative">
                  <span className="inline-block font-[family-name:var(--font-barlow)] text-[10px] font-semibold tracking-[0.2em] uppercase text-orange-500 mb-2">
                    {service.subtitle}
                  </span>
                  <h3 className="font-[family-name:var(--font-barlow)] text-xl font-bold text-slate-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5">
                    {service.desc}
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-1.5">
                        <svg viewBox="0 0 16 16" className="w-3 h-3 text-orange-500 shrink-0" fill="currentColor">
                          <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm3.28 5.22a.75.75 0 00-1.06 0L7 8.44 5.78 7.22a.75.75 0 00-1.06 1.06l1.75 1.75a.75.75 0 001.06 0l3.75-3.75a.75.75 0 000-1.06z" />
                        </svg>
                        <span className="text-xs text-slate-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process advantage */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="hazard-stripe w-8 h-1 rounded-full" />
            <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
              Perché lo Stampaggio a Caldo
            </h2>
          </div>
          <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-10">
            Vantaggi del Processo
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Proprietà Superiori",
                desc: "Caratteristiche meccaniche e superficiali migliori rispetto alla fusione tradizionale.",
              },
              {
                title: "Meno Scarti",
                desc: "Il processo genera una percentuale di scarto significativamente inferiore rispetto ad altre tecnologie.",
              },
              {
                title: "Flessibilità",
                desc: "Possibilità di realizzare geometrie complesse, inclusi fori interni, direttamente nello stampaggio.",
              },
              {
                title: "Efficienza",
                desc: "Tempi di ciclo ridotti e automazione avanzata per produzioni competitive su piccole e grandi serie.",
              },
            ].map((adv) => (
              <div key={adv.title} className="card-stamped bg-slate-50 rounded-[5px] p-5">
                <h4 className="font-[family-name:var(--font-barlow)] text-base font-bold text-slate-800 mb-2">
                  {adv.title}
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alutech subsidiary */}
      <section className="py-16 sm:py-20 bg-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-[5px] p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-block font-[family-name:var(--font-barlow)] text-[10px] font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2">
                  Azienda Consociata
                </span>
                <h3 className="font-[family-name:var(--font-barlow)] text-2xl font-bold text-slate-800 mb-4">
                  Alutech — Prodotti Finiti
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Fondata nel 2004, Alutech è la nostra consociata dedicata alla
                  produzione di prodotti finiti completi, dal design iniziale alla
                  consegna finale. Specializzata in soluzioni innovative come la
                  rubinetteria da cucina in alluminio priva di piombo.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Design completo", "Alluminio senza piombo", "Prodotto finito", "Dal 2004"].map((tag) => (
                    <span
                      key={tag}
                      className="inline-block bg-sky-50 text-sky-700 text-xs font-medium px-2.5 py-1 rounded border border-sky-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="bg-slate-50 border border-slate-200 rounded-[5px] p-8 text-center">
                  <div className="tech-number text-5xl text-sky-500 mb-2">2004</div>
                  <div className="font-[family-name:var(--font-barlow)] text-sm font-bold text-slate-800">
                    Anno di Fondazione
                  </div>
                  <div className="text-xs text-slate-400 mt-1">Design → Produzione → Consegna</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          <h2 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-white mb-3">
            Cerchi un Partner per la Produzione?
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Contattaci per discutere le tue esigenze. Il nostro team è pronto
            ad offrirti soluzioni su misura.
          </p>
          <Link
            href="/contatti"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-[family-name:var(--font-barlow)] font-bold text-sm uppercase tracking-wide px-8 py-3 rounded transition-colors"
          >
            Richiedi Informazioni
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor">
              <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
