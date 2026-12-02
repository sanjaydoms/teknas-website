import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_INDICATORS } from '../data/teknasData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 teknas-paper-bg text-[#050505] py-14 sm:py-28 px-6 sm:px-10 overflow-hidden"
    >
      {/* Massive Red Background Wordmark Behind Centered Bottle (like MOUTHFEELS in video) */}
      <div className="max-w-7xl mx-auto text-center mb-10 select-none pointer-events-none">
        <h2 className="font-display text-[14vw] sm:text-[11vw] lg:text-[8.5rem] leading-[0.86] tracking-tighter uppercase text-[#E50916]">
          PURE UTILITY
        </h2>
      </div>

      {/* Left Photo Card + Center Bottle Space + Right Editorial Breakdown */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT VISUAL CARD */}
        <div className="about-reveal lg:col-span-4 space-y-3">
          <div className="relative overflow-hidden border border-black/15 bg-[#050505] aspect-[16/10] group">
            <img
              src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80"
              alt="Paint thinning and brush preparation"
              loading="lazy"
              className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-3 left-3 bg-[#E50916] text-white px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.2em]">
              TEKNAS FORMULATION
            </div>
          </div>
          <p className="font-heading text-sm font-medium text-[#1A1A1A]">
            Compatible oil-based paint thinning &amp; brush care
          </p>
        </div>

        {/* CENTER BOTTLE COLUMN */}
        <div className="hidden lg:block lg:col-span-4" />

        {/* RIGHT EDITORIAL COPY */}
        <div className="about-reveal lg:col-span-4 space-y-6">
          <div>
            <span className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#E50916]">
              WHAT IS TURPENTINE OIL?
            </span>
            <p className="text-base text-[#1A1A1A] leading-relaxed mt-2">
              Turpentine Oil is a solvent commonly used in compatible painting applications for
              thinning suitable oil-based paints and cleaning painting tools.
            </p>
          </div>

          <div className="pt-4 border-t border-black/15 space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#050505]">
              CORE CAPABILITIES
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {ABOUT_INDICATORS.map((item, idx) => (
                <div key={item} className="border-l-2 border-[#E50916] pl-3 py-0.5">
                  <span className="font-heading text-[11px] font-bold text-[#E50916] block">
                    0{idx + 1}
                  </span>
                  <span className="font-heading text-xs font-bold uppercase tracking-wide text-[#050505]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
