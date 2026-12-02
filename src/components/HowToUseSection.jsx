import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOW_TO_USE_STEPS } from '../data/teknasData';

gsap.registerPlugin(ScrollTrigger);

export default function HowToUseSection() {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-to-use"
      ref={sectionRef}
      className="relative z-20 teknas-paper-bg text-[#050505] py-24 sm:py-32 px-6 sm:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16 space-y-4">
          <span className="font-heading text-xs uppercase tracking-[0.26em] text-[#E50916] font-semibold block">
            HOW TO USE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-[#050505]">
            SIMPLE STEPS.
            <br />
            <span className="text-[#E50916]">BETTER PREPARATION.</span>
          </h2>
        </div>

        {/* Desktop Horizontal Progress Track */}
        <div className="hidden lg:block relative mb-10">
          <div className="h-[2px] w-full bg-black/15" />
          <div
            ref={progressRef}
            className="absolute top-0 left-0 h-[2px] w-full bg-[#E50916] origin-left"
          />
        </div>

        {/* 5-Step Timeline: Horizontal on Desktop, Vertical on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-5 relative">
          {HOW_TO_USE_STEPS.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <motion.button
                key={step.num}
                type="button"
                initial={{ y: 12 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setActiveStep(idx)}
                className={`text-left group relative pl-7 lg:pl-0 pt-1 lg:pt-6 border-l-2 lg:border-l-0 transition-all cursor-pointer ${
                  isActive ? 'border-[#E50916]' : 'border-black/20'
                }`}
              >
                {/* Step Indicator Dot */}
                <span
                  className={`absolute -left-[9px] lg:left-0 top-1.5 lg:-top-[47px] w-4 h-4 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                    isActive
                      ? 'bg-[#E50916] border-[#E50916] shadow-[0_0_16px_rgba(229,9,22,0.5)]'
                      : 'bg-white border-black/35 group-hover:border-[#E50916]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-white' : 'bg-transparent'
                    }`}
                  />
                </span>

                <span className="font-heading text-xs font-bold tracking-[0.2em] text-[#E50916] block">
                  {step.num}
                </span>
                <h3 className="font-heading text-base font-bold uppercase tracking-wide text-[#050505] mt-2 group-hover:text-[#E50916] transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-[#1F1F1F] mt-2 leading-relaxed">{step.desc}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
