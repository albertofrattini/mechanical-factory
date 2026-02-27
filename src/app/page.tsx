import Link from "next/link";

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative bg-slate-900 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-blueprint opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/70" />

      {/* Decorative gear outline */}
      <svg
        className="absolute right-[-8%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] text-orange-500/[0.06]"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M100 30a70 70 0 110 140 70 70 0 010-140zm0 20a50 50 0 100 100 50 50 0 000-100z" />
        <rect x="93" y="0" width="14" height="30" rx="3" />
        <rect x="93" y="170" width="14" height="30" rx="3" />
        <rect x="0" y="93" width="30" height="14" rx="3" />
        <rect x="170" y="93" width="30" height="14" rx="3" />
        <rect x="25" y="25" width="14" height="30" rx="3" transform="rotate(45 32 40)" />
        <rect x="155" y="25" width="14" height="30" rx="3" transform="rotate(-45 162 40)" />
        <rect x="25" y="145" width="14" height="30" rx="3" transform="rotate(-45 32 160)" />
        <rect x="155" y="145" width="14" height="30" rx="3" transform="rotate(45 162 160)" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded px-3 py-1 mb-6 animate-fade-in-up">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            <span className="font-[family-name:var(--font-barlow)] text-xs font-semibold tracking-[0.15em] uppercase text-orange-400">
              Oltre 40 anni di esperienza
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-barlow)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6 animate-fade-in-up stagger-1">
            Stampaggio a Caldo
            <br />
            e Lavorazione
            <br />
            <span className="text-orange-500">Metalli di Precisione</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-8 max-w-lg animate-fade-in-up stagger-2">
            Componenti stampati in ottone, alluminio e acciaio per i settori
            idro-sanitario, valvolame, arredamento e moda. Qualità certificata
            ISO 9001:2015.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up stagger-3">
            <Link
              href="/contatti"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-[family-name:var(--font-barlow)] font-bold text-sm uppercase tracking-wide px-7 py-3 rounded transition-colors duration-200"
            >
              Richiedi Preventivo
              <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor">
                <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" />
              </svg>
            </Link>
            <Link
              href="/produzione"
              className="inline-flex items-center justify-center gap-2 border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-[family-name:var(--font-barlow)] font-bold text-sm uppercase tracking-wide px-7 py-3 rounded transition-colors duration-200"
            >
              Le Nostre Capacità
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 pt-8 border-t border-slate-700/50 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 animate-fade-in-up stagger-4">
          {[
            { value: "40+", label: "Anni di Esperienza", suffix: "" },
            { value: "12.000", label: "m² Area Produttiva", suffix: "" },
            { value: "5", label: "Impianti di Stampaggio", suffix: "" },
            { value: "400", label: "Tonnellate Max", suffix: "t" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="tech-number text-2xl sm:text-3xl text-orange-500 mb-1">
                {stat.value}
                <span className="text-lg text-orange-400">{stat.suffix}</span>
              </div>
              <div className="font-[family-name:var(--font-barlow)] text-xs sm:text-sm text-slate-500 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Capabilities ─── */
function Capabilities() {
  const tiles = [
    {
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: "Stampaggio a Caldo",
      desc: "5 impianti da 200 a 400 tonnellate per la produzione di componenti stampati con caratteristiche meccaniche superiori e minimo scarto.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
        </svg>
      ),
      title: "Lavorazioni Meccaniche",
      desc: "Torneria con transfer robotizzati, torni CNC e centri di lavoro per tornitura, fresatura e finitura di precisione.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
          <path d="M14 2v6h6" />
          <path d="M16 13H8M16 17H8M10 9H8" />
        </svg>
      ),
      title: "Progettazione & Stampi",
      desc: "Ufficio tecnico con sistemi CAD/CAM 3D. Costruzione stampi con centri di fresatura CNC e macchine a filo per erosione.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 12l2 2 4-4" />
          <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Controllo Qualità",
      desc: "Sistema di gestione qualità certificato ISO 9001:2015 applicato a tutti i reparti, dalla materia prima al prodotto finito.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="hazard-stripe w-8 h-1 rounded-full" />
          <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
            Le Nostre Capacità
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tiles.map((tile) => (
            <div
              key={tile.title}
              className="card-stamped bg-white rounded-[5px] p-6 shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              <div className="text-orange-500 mb-4 group-hover:text-orange-600 transition-colors">
                {tile.icon}
              </div>
              <h3 className="font-[family-name:var(--font-barlow)] text-lg font-bold text-slate-800 mb-2">
                {tile.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {tile.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Products ─── */
function Products() {
  const products = [
    {
      title: "Componenti in Ottone",
      desc: "Rubinetteria, valvole e raccordi idro-sanitari realizzati con leghe certificate in diverse tipologie.",
      specs: ["Leghe certificate", "Finitura superficiale", "Semilavorati e finiti"],
      color: "bg-amber-400",
    },
    {
      title: "Componenti in Alluminio",
      desc: "Componenti ingegneristici e meccanici ottenuti tramite stampaggio a caldo con proprietà meccaniche superiori.",
      specs: ["Alta resistenza", "Leggerezza", "Componenti tecnici"],
      color: "bg-sky-500",
    },
    {
      title: "Lavorazioni per Conto Terzi",
      desc: "Lavorazioni meccaniche su disegno o specifica del cliente per ottone, alluminio, acciaio e materie plastiche.",
      specs: ["Su disegno cliente", "Multi-materiale", "Piccole e grandi serie"],
      color: "bg-orange-500",
    },
    {
      title: "Arredamento & Moda",
      desc: "Componenti decorativi e funzionali per il settore arredamento bagno, mobili e accessori moda.",
      specs: ["Design su misura", "Finiture pregiate", "Prototipazione"],
      color: "bg-slate-700",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-3">
          <div className="hazard-stripe w-8 h-1 rounded-full" />
          <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
            I Nostri Prodotti
          </h2>
        </div>
        <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-10">
          Soluzioni per Ogni Settore Industriale
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {products.map((product) => (
            <div
              key={product.title}
              className="relative border border-slate-200 rounded-[5px] p-6 hover:border-slate-300 transition-colors group overflow-hidden"
            >
              {/* Top color accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${product.color}`} />

              <h4 className="font-[family-name:var(--font-barlow)] text-xl font-bold text-slate-800 mb-2 mt-2">
                {product.title}
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                {product.desc}
              </p>

              {/* Specs chips */}
              <div className="flex flex-wrap gap-2">
                {product.specs.map((spec) => (
                  <span
                    key={spec}
                    className="inline-block bg-slate-50 text-slate-600 text-xs font-medium px-2.5 py-1 rounded border border-slate-100"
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
  );
}

/* ─── Industries Served ─── */
function Industries() {
  const industries = [
    {
      name: "Idro-Sanitario",
      desc: "Componenti per rubinetteria e sistemi idraulici con leghe a norma per contatto con acqua potabile.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
        </svg>
      ),
    },
    {
      name: "Valvolame",
      desc: "Corpi valvola e componenti di precisione per applicazioni industriali e civili.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v4M12 19v4M1 12h4M19 12h4" />
        </svg>
      ),
    },
    {
      name: "Arredamento",
      desc: "Componenti decorativi e strutturali per il settore arredamento bagno e mobili di design.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      ),
    },
    {
      name: "Moda & Accessori",
      desc: "Fibbie, chiusure e accessori metallici per il settore fashion e pelletteria.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-3">
          <div className="hazard-stripe w-8 h-1 rounded-full" />
          <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
            Settori Serviti
          </h2>
        </div>
        <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-10">
          Industrie che si Affidano a Noi
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="bg-white border border-slate-200 rounded-[5px] p-5 hover:border-orange-300 hover:shadow-sm transition-all duration-300 group"
            >
              <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center text-orange-500 mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                {industry.icon}
              </div>
              <h4 className="font-[family-name:var(--font-barlow)] text-base font-bold text-slate-800 mb-1.5">
                {industry.name}
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                {industry.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Timeline / History ─── */
function History() {
  const milestones = [
    { year: "1960", text: "Fondazione Falda e Anchisi, pionieri dello stampaggio a caldo" },
    { year: "1990", text: "Nasce A.G. Press Srl con nuove tecnologie e impianti moderni" },
    { year: "1995", text: "Acquisizione di Falda e Anchisi, ampliamento capacità produttiva" },
    { year: "2004", text: "Creazione di Alutech per prodotti finiti dal design alla consegna" },
    { year: "2005", text: "Ottenimento certificazione ISO 9001" },
    { year: "2009", text: "Sviluppo rubinetteria da cucina in alluminio senza piombo" },
    { year: "2014", text: "Importanti investimenti nel reparto torneria CNC" },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-3">
          <div className="hazard-stripe w-8 h-1 rounded-full" />
          <h2 className="font-[family-name:var(--font-barlow)] text-sm font-bold tracking-[0.2em] uppercase text-slate-400">
            La Nostra Storia
          </h2>
        </div>
        <h3 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-slate-800 mb-10">
          Tradizione e Innovazione dal 1960
        </h3>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-slate-200 sm:-translate-x-px" />

          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className={`relative flex items-start gap-6 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ml-12 sm:ml-0 ${
                    i % 2 === 0 ? "sm:text-right sm:pr-10" : "sm:text-left sm:pl-10"
                  }`}
                >
                  <div className="bg-white border border-slate-200 rounded-[5px] p-4 inline-block max-w-sm">
                    <span className="tech-number text-lg text-orange-500 block mb-1">
                      {m.year}
                    </span>
                    <p className="text-sm text-slate-600">{m.text}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="absolute left-4 sm:left-1/2 w-3 h-3 bg-orange-500 rounded-full border-2 border-white shadow-sm -translate-x-1.5 sm:-translate-x-1.5 mt-4" />

                {/* Spacer for alternating layout */}
                <div className="hidden sm:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Band ─── */
function CTABand() {
  return (
    <section className="relative bg-slate-800 overflow-hidden">
      <div className="absolute inset-0 bg-blueprint opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-[family-name:var(--font-barlow)] text-2xl sm:text-3xl font-bold text-white mb-3">
              Hai un Progetto? Parliamone.
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-lg">
              Il nostro ufficio tecnico è pronto ad analizzare le vostre
              esigenze e proporre soluzioni ottimizzate per costi, tempi e
              qualità. Rispondiamo entro 24 ore lavorative.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 lg:justify-end">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/10 rounded flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase font-[family-name:var(--font-barlow)] tracking-wide">
                  Telefono
                </div>
                <a href="tel:+390323827052" className="text-white font-semibold text-sm hover:text-sky-400 transition-colors">
                  +39 0323 827 052
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/10 rounded flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase font-[family-name:var(--font-barlow)] tracking-wide">
                  Email
                </div>
                <a href="mailto:info@agpress-srl.it" className="text-white font-semibold text-sm hover:text-sky-400 transition-colors">
                  info@agpress-srl.it
                </a>
              </div>
            </div>

            <Link
              href="/contatti"
              className="bg-orange-500 hover:bg-orange-600 text-white font-[family-name:var(--font-barlow)] font-bold text-sm uppercase tracking-wide px-7 py-3 rounded transition-colors duration-200"
            >
              Contattaci
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <>
      <Hero />
      <Capabilities />
      <Products />
      <Industries />
      <History />
      <CTABand />
    </>
  );
}
