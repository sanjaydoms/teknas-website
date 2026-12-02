import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { APPLICATIONS } from '../data/teknasData';

gsap.registerPlugin(ScrollTrigger);

export default function ApplicationsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.app-card', {
        y: 28,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      });

      // Subtle parallax on images
      gsap.utils.toArray('.app-parallax-img').forEach((img) => {
        gsap.to(img, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="applications"
      ref={sectionRef}
      className="relative z-20 bg-[#0B0B0B] text-white py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14 space-y-4">
          <span className="font-heading text-[11px] uppercase tracking-[0.26em] text-[#E50916] font-semibold block">
            APPLICATIONS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95]">
            MADE FOR YOUR
            <br />
            <span className="text-[#E50916]">PAINTING APPLICATIONS.</span>
          </h2>
        </div>

        {/* Four Editorial Image Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {APPLICATIONS.map((app, idx) => (
            <div
              key={app.id}
              className={`app-card group relative overflow-hidden rounded-sm border border-white/10 bg-[#050505] h-[320px] sm:h-[380px] lg:h-[430px] flex flex-col justify-end ${
                idx % 2 === 1 ? 'lg:mt-10' : ''
              }`}
            >
              <img
                src={app.image}
                alt={app.title}
                loading="lazy"
                className="app-parallax-img absolute inset-0 w-full h-[115%] object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(5,5,5,0.05) 0%, rgba(5,5,5,0.45) 55%, rgba(5,5,5,0.95) 100%)',
                }}
              />
              <div className="relative z-10 p-6 space-y-2">
                <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                  {app.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#D4D4D4]">{app.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
