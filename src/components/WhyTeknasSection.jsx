import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Layers, Package, Wrench } from 'lucide-react';
import { WHY_TEKNAS_FEATURES } from '../data/teknasData';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  ShieldCheck,
  Layers,
  Package,
  Wrench,
};

export default function WhyTeknasSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.why-block', {
        y: 24,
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
      id="why-teknas"
      ref={sectionRef}
      className="relative z-20 bg-[#0B0B0B] text-white py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-start-5 lg:col-span-8 space-y-4">
            <span className="font-heading text-[11px] uppercase tracking-[0.26em] text-[#E50916] font-semibold block">
              WHY CHOOSE TEKNAS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95]">
              QUALITY IN
              <br />
              <span className="text-[#E50916]">EVERY DETAIL.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_TEKNAS_FEATURES.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div
                key={item.num}
                className="why-block group p-7 bg-white text-[#050505] border border-white/20 hover:border-[#E50916] rounded-sm transition-colors duration-300 flex flex-col justify-between min-h-[240px] shadow-lg"
              >
                <div className="flex items-center justify-start">
                  {Icon && <Icon className="w-6 h-6 text-[#E50916] stroke-[1.5]" />}
                </div>

                <div className="space-y-2.5 pt-8">
                  <h3 className="font-heading text-base sm:text-lg font-bold uppercase tracking-wide text-[#050505]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#333333] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
