import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCT_SIZES } from '../data/teknasData';

gsap.registerPlugin(ScrollTrigger);

export default function CollectionSection({ selectedSize, onSelectSize }) {
  const sectionRef = useRef(null);
  const b200Ref = useRef(null);
  const b500Ref = useRef(null);
  const b1lRef = useRef(null);
  const b5lRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 68%',
          once: true,
        },
      });

      tl.fromTo(
        b200Ref.current,
        { opacity: 0, y: 36, scale: 0.88 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out' }
      )
        .fromTo(
          b1lRef.current,
          { opacity: 0, x: 60, y: 20, scale: 0.9 },
          { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' },
          '-=0.45'
        )
        .fromTo(
          b5lRef.current,
          { opacity: 0, y: 45, scale: 1.08 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.45'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const bottleRefs = [b200Ref, b500Ref, b1lRef, b5lRef];

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative z-20 teknas-paper-bg text-[#050505] py-24 sm:py-32 px-6 sm:px-10 border-t border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <span className="font-heading italic text-sm text-[#050505]/70 block">
            Availability
          </span>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] text-[#050505]">
            FOUR PACKAGING
            <br />
            <span className="text-[#E50916]">OPTIONS.</span>
          </h2>
        </div>

        {/* 4-BOTTLE SIDE-BY-SIDE STUDIO LINEUP */}
        <div className="relative pt-4 pb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-end max-w-5xl mx-auto">
            {PRODUCT_SIZES.map((item, idx) => {
              const isSelected = item.id === selectedSize;
              return (
                <button
                  key={item.id}
                  ref={bottleRefs[idx]}
                  type="button"
                  onClick={() => onSelectSize(item.id)}
                  className="group relative flex flex-col items-center justify-end focus:outline-none cursor-pointer"
                >
                  <img
                    id={item.id === '500ml' ? 'slot-500ml-img' : undefined}
                    src={item.image}
                    alt={item.name}
                    style={item.id === '500ml' ? { opacity: 0 } : undefined}
                    className={`${item.heightClass} w-auto object-contain transition-transform duration-500 select-none ${
                      isSelected
                        ? 'scale-105 drop-shadow-[14px_24px_28px_rgba(229,9,22,0.22)]'
                        : 'opacity-90 group-hover:opacity-100 group-hover:-translate-y-1.5 drop-shadow-[12px_22px_24px_rgba(0,0,0,0.22)]'
                    }`}
                  />

                  <div className="mt-5 flex flex-col items-center">
                    <span
                      className={`font-heading text-sm font-bold tracking-[0.18em] transition-colors ${
                        isSelected ? 'text-[#E50916]' : 'text-[#050505] group-hover:text-[#E50916]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
