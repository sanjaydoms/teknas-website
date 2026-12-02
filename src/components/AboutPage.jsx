import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Layers, Package, Wrench, CheckCircle2 } from 'lucide-react';
import { PRODUCT_SIZES, WHY_TEKNAS_FEATURES, SAFETY_GUIDELINES } from '../data/teknasData';

const ICON_MAP = {
  ShieldCheck,
  Layers,
  Package,
  Wrench,
};

const WHO_USES_TEKNAS = [
  {
    title: 'Furniture & Joinery Workshops',
    desc: 'Supports smooth thinning of compatible oil-based primers and finishes for cabinetry, doors, and fine timber work.',
  },
  {
    title: 'Decorators & Site Painters',
    desc: 'Helps maintain consistent paint flow and clean bristles across residential and commercial painting projects.',
  },
  {
    title: 'Metalwork & Fabrication',
    desc: 'Assists with compatible oil-based coatings and equipment cleaning on gates, railings, and structural steel.',
  },
  {
    title: 'Studio & General Maintenance',
    desc: 'Convenient 200ML and 500ML packs suited for detail work, brush restoration, and routine tool upkeep.',
  },
];

export default function AboutPage({ onOpenEnquiry, onNavigateHome }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
      {/* ABOUT US HERO: Full-Width Turpentine Oil & Painting Craft Background */}
      <section className="relative w-full bg-[#050505] text-white pt-40 pb-28 sm:pt-48 sm:pb-36 px-6 sm:px-10 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1800&q=85"
          alt="Oil painting brushes and turpentine solvent preparation"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-55 scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.76) 55%, rgba(101,0,8,0.55) 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-6"
          >
            <span className="inline-block font-heading text-xs font-bold uppercase tracking-[0.26em] text-[#E50916]">
              ABOUT TEKNAS
            </span>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] text-white">
              FOR A BETTER
              <br />
              <span className="text-[#E50916]">BUILT.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#E5E5E5] leading-relaxed max-w-2xl">
              TEKNAS PAINTS is built around one clear focus: delivering reliable painting solvents
              and preparation essentials that support cleaner brushwork, smoother finishes, and
              dependable tool care across every project.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenEnquiry('500ml')}
                className="px-7 py-3.5 bg-[#E50916] hover:bg-[#c80712] text-white font-heading text-xs font-bold uppercase tracking-[0.18em] rounded-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                ENQUIRE NOW
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onNavigateHome}
                className="px-7 py-3.5 bg-white/5 hover:bg-white hover:text-[#050505] border border-white/35 text-white font-heading text-xs font-bold uppercase tracking-[0.18em] rounded-sm transition-colors cursor-pointer"
              >
                EXPLORE TURPENTINE OIL
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Thin Red Architectural Accent Line */}
      <div className="h-[3px] w-full bg-[#E50916]" />

      {/* KEY HIGHLIGHTS STRIP */}
      <section className="relative teknas-paper-bg text-[#050505] py-12 px-6 sm:px-10 border-b border-black/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="font-display text-3xl sm:text-4xl text-[#E50916] block">4 SIZES</span>
            <p className="text-xs sm:text-sm font-medium text-[#1F1F1F] mt-1">
              200ML, 500ML, 1L &amp; 5L Packaging
            </p>
          </div>
          <div>
            <span className="font-display text-3xl sm:text-4xl text-[#050505] block">
              OIL-BASED
            </span>
            <p className="text-xs sm:text-sm font-medium text-[#1F1F1F] mt-1">
              Compatible Paint Thinning
            </p>
          </div>
          <div>
            <span className="font-display text-3xl sm:text-4xl text-[#E50916] block">
              TOOL CARE
            </span>
            <p className="text-xs sm:text-sm font-medium text-[#1F1F1F] mt-1">
              Brush &amp; Equipment Residue Removal
            </p>
          </div>
          <div>
            <span className="font-display text-3xl sm:text-4xl text-[#050505] block">
              4 SECTORS
            </span>
            <p className="text-xs sm:text-sm font-medium text-[#1F1F1F] mt-1">
              Furniture, Wood, Metal &amp; Decorative
            </p>
          </div>
        </div>
      </section>

      {/* OUR PURPOSE & CRAFT (LIGHT PAPER SECTION) */}
      <section className="relative teknas-paper-bg text-[#050505] py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-sm border border-black/10 aspect-[4/3] shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1000&q=80"
                alt="Painting craftsmanship and surface preparation"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916] block">
              OUR APPROACH
            </span>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-[#050505]">
              THE RIGHT SOLVENT.
              <br />
              <span className="text-[#E50916]">THE BETTER FINISH.</span>
            </h2>
            <p className="text-base text-[#1F1F1F] leading-relaxed">
              Every coat of oil-based paint depends on proper thinning, clean tools, and careful
              surface preparation. TEKNAS Turpentine Oil is designed for compatible oil-based
              painting workflows—helping painters, workshops, and contractors achieve smooth
              brushability and dependable cleanup.
            </p>
            <p className="text-base text-[#1F1F1F] leading-relaxed">
              Whether adjusting viscosity before application or removing paint residue from brushes
              after a job, consistent solvent performance helps extend equipment life and preserve
              finish quality.
            </p>
            <p className="text-base text-[#1F1F1F] leading-relaxed">
              From compact 200ML touch-up bottles to heavy-duty 5L contractor jugs with integrated
              carry handles, our packaging range is built for practical handling at every scale.
            </p>
          </div>
        </div>
      </section>

      {/* WHO USES TEKNAS (DARK EDITORIAL SECTION) */}
      <section className="relative bg-[#050505] text-white py-20 sm:py-28 px-6 sm:px-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916] block">
              BUILT FOR PRACTITIONERS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95]">
              WHERE TEKNAS <span className="text-[#E50916]">FITS IN.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHO_USES_TEKNAS.map((item) => (
              <div
                key={item.title}
                className="p-8 bg-[#0B0B0B] border border-white/10 hover:border-[#E50916]/60 rounded-sm transition-colors space-y-3"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#E50916] shrink-0" />
                  <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#D4D4D4] leading-relaxed pl-8">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUR CORE PILLARS (DARK SECTION) */}
      <section className="relative bg-[#0B0B0B] text-white py-20 sm:py-28 px-6 sm:px-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916] block">
              WHAT DRIVES TEKNAS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95]">
              QUALITY IN <span className="text-[#E50916]">EVERY DETAIL.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_TEKNAS_FEATURES.map((item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <div
                  key={item.num}
                  className="p-7 bg-white border border-white/10 hover:border-[#E50916] rounded-sm transition-colors flex flex-col justify-between min-h-[220px] shadow-lg"
                >
                  <div>{Icon && <Icon className="w-6 h-6 text-[#E50916] stroke-[1.5]" />}</div>
                  <div className="space-y-2 pt-8">
                    <h3 className="font-heading text-base sm:text-lg font-bold uppercase tracking-wide text-[#050505]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#333333] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SAFETY COMMITMENT & PACKAGING LINEUP */}
      <section className="relative teknas-paper-bg text-[#050505] py-20 sm:py-24 px-6 sm:px-10 border-t border-black/15">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Responsible Handling Summary */}
          <div className="bg-white border border-black/10 rounded-sm p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="lg:col-span-5 space-y-3">
              <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916] block">
                RESPONSIBLE USE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight leading-[0.95]">
                HANDLE WITH CARE.
                <br />
                <span className="text-[#E50916]">STORE SAFELY.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SAFETY_GUIDELINES.map((g, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-[#1F1F1F]">
                  <span className="w-2 h-2 rounded-full bg-[#E50916] mt-1.5 shrink-0" />
                  <span>{g.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Packaging Lineup */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916] block">
                  PRODUCT RANGE
                </span>
                <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight mt-2">
                  FOUR PACKAGING <span className="text-[#E50916]">OPTIONS.</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenEnquiry('500ml')}
                className="self-start sm:self-auto px-6 py-3 bg-[#E50916] hover:bg-[#c80712] text-white font-heading text-xs font-bold uppercase tracking-[0.18em] rounded-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                ENQUIRE FOR SUPPLY
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-end">
              {PRODUCT_SIZES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenEnquiry(item.id)}
                  className="group bg-white border border-black/10 hover:border-[#E50916] p-6 rounded-sm flex flex-col items-center justify-end transition-colors cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-44 sm:h-52 w-auto object-contain group-hover:-translate-y-1.5 transition-transform duration-300"
                  />
                  <span className="mt-4 font-heading text-sm font-bold tracking-[0.18em] text-[#050505] group-hover:text-[#E50916]">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
