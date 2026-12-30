import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export default function ProductJourneyLayer({ wrapperRef }) {
  const bottleContainerRef = useRef(null);
  const bottleFloatRef = useRef(null);
  const trailPathRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      const slotImg = document.querySelector('#slot-500ml-img');
      if (slotImg) slotImg.style.opacity = '1';
      if (bottleContainerRef.current) bottleContainerRef.current.style.display = 'none';
      return;
    }

    const showFixedBottle = () => {
      const slotImg = document.querySelector('#slot-500ml-img');
      if (bottleContainerRef.current) {
        bottleContainerRef.current.style.visibility = 'visible';
        bottleContainerRef.current.style.opacity = '1';
      }
      if (slotImg) slotImg.style.opacity = '0';
    };

    const lockBottleInCollection = () => {
      const slotImg = document.querySelector('#slot-500ml-img');
      if (bottleContainerRef.current) {
        bottleContainerRef.current.style.visibility = 'hidden';
        bottleContainerRef.current.style.opacity = '0';
      }
      if (slotImg) slotImg.style.opacity = '1';
    };

    // Deterministic DOM-rect check: guarantees bottle never appears below #collection on reload or fast scroll
    const syncBottleState = () => {
      const isDesktop = window.innerWidth >= 1024;
      const slotImg = document.querySelector('#slot-500ml-img');
      if (!isDesktop) {
        // The tablet/mobile timelines below show the bottle and fade it out on scroll.
        if (slotImg) slotImg.style.opacity = '1';
        return;
      }

      if (!slotImg) return;
      const rect = slotImg.getBoundingClientRect();
      const slotCenterY = rect.top + rect.height / 2;
      if (slotCenterY <= window.innerHeight / 2 + 6) {
        lockBottleInCollection();
      } else {
        showFixedBottle();
      }
    };

    // Run immediately on mount before first paint settles
    syncBottleState();

    const ctx = gsap.context(() => {
      // Centre with percentages: a CSS translate gets baked into pixels by GSAP, which
      // put the bottle half its height too low whenever its image had not loaded yet.
      gsap.set(bottleContainerRef.current, { xPercent: -50, yPercent: -50 });

      gsap.fromTo(
        bottleFloatRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.7, ease: 'power2.out' }
      );

      if (trailPathRef.current) {
        const len = trailPathRef.current.getTotalLength();
        gsap.set(trailPathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(trailPathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.7,
          },
        });
      }

      const mm = gsap.matchMedia();

      // DESKTOP: Centered continuous bottle storytelling stopping permanently at #slot-500ml-img
      mm.add('(min-width: 1024px)', () => {
        const getSlotMetrics = () => {
          const slotImg = document.querySelector('#slot-500ml-img');
          const bottleEl = bottleContainerRef.current;
          if (!slotImg || !bottleEl) {
            return { x: -window.innerWidth * 0.12, y: 0, scale: 0.56 };
          }
          const slotRect = slotImg.getBoundingClientRect();
          const baseHeight = bottleEl.offsetHeight || 512;
          const slotCenterX = slotRect.left + slotRect.width / 2;
          return {
            x: slotCenterX - window.innerWidth / 2,
            y: 0,
            scale: slotRect.height / baseHeight,
          };
        };

        gsap.set(bottleContainerRef.current, {
          scale: 1.28,
          y: -18,
          x: 16,
          rotation: 16,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            endTrigger: '#slot-500ml-img',
            end: 'center center',
            scrub: 0.85,
            invalidateOnRefresh: true,
            onEnter: syncBottleState,
            onEnterBack: syncBottleState,
            onLeave: lockBottleInCollection,
            onUpdate: syncBottleState,
            onRefresh: syncBottleState,
          },
        });

        tl.to(bottleContainerRef.current, {
          x: 0,
          y: 10,
          rotation: 0,
          scale: 0.96,
          ease: 'none',
          duration: 1.2,
        })
          .to(bottleContainerRef.current, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 0.9,
            ease: 'none',
            duration: 2.4,
          })
          .to(bottleContainerRef.current, {
            x: () => getSlotMetrics().x,
            y: () => getSlotMetrics().y,
            scale: () => getSlotMetrics().scale,
            rotation: 0,
            ease: 'power1.inOut',
            duration: 1.2,
          });

        syncBottleState();
      });

      // TABLET (768px - 1023px)
      mm.add('(min-width: 768px) and (max-width: 1023px)', () => {
        const slotImg = document.querySelector('#slot-500ml-img');
        if (slotImg) slotImg.style.opacity = '1';

        gsap.set(bottleContainerRef.current, {
          scale: 0.95,
          y: -10,
          x: 10,
          rotation: 14,
          autoAlpha: 1,
        });

        const tabletTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: () => {
              const aboutEl = document.querySelector('#about');
              return aboutEl ? `${aboutEl.offsetTop + 150}px top` : '+=1100';
            },
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        tabletTl.to(bottleContainerRef.current, {
          x: '26vw',
          y: '18vh',
          scale: 0.45,
          rotation: 0,
          autoAlpha: 0,
        });

        syncBottleState();
      });

      // MOBILE (< 768px)
      mm.add('(max-width: 767px)', () => {
        const slotImg = document.querySelector('#slot-500ml-img');
        if (slotImg) slotImg.style.opacity = '1';

        // Fit the bottle between the headline and the text below it on any phone height.
        const headline = document.querySelector('#hero h1').getBoundingClientRect();
        const story = document.querySelector('#hero h2').parentElement.getBoundingClientRect();
        const top = headline.bottom + window.scrollY - 24; // slight overlap with the headline
        const bottom = story.top + window.scrollY - 36; // it still has 24px to slide up
        const startY = (top + bottom) / 2 - window.innerHeight / 2;

        gsap.set(bottleContainerRef.current, {
          scale: Math.min(0.9, (bottom - top) / bottleContainerRef.current.offsetHeight),
          y: startY,
          x: 0,
          rotation: 10,
          autoAlpha: 1,
        });

        const mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: '+=550',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

        mobileTl.to(bottleContainerRef.current, {
          y: startY + 45,
          scale: 0.5,
          rotation: 0,
          autoAlpha: 0,
        });

        syncBottleState();
      });
    });

    const handleLoad = () => {
      ScrollTrigger.refresh();
      syncBottleState();
    };

    window.addEventListener('scroll', syncBottleState, { passive: true });
    window.addEventListener('resize', syncBottleState, { passive: true });
    window.addEventListener('load', handleLoad);

    // Also run after a brief tick in case browser restores scrollY right after mount
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      syncBottleState();
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', syncBottleState);
      window.removeEventListener('resize', syncBottleState);
      window.removeEventListener('load', handleLoad);
      ctx.revert();
    };
  }, [wrapperRef]);

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-25"
        aria-hidden="true"
      >
        <svg className="w-full h-full" viewBox="0 0 1440 1000" preserveAspectRatio="none" fill="none">
          <path
            ref={trailPathRef}
            d="M 720 40 L 720 420 C 720 560, 1080 600, 720 760 C 480 860, 720 940, 720 990"
            stroke="#E50916"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div
        ref={bottleContainerRef}
        style={{ visibility: 'hidden', opacity: 0 }}
        className="pointer-events-none fixed top-1/2 left-1/2 z-30 will-change-transform"
        aria-hidden="true"
      >
        <div ref={bottleFloatRef} className="relative flex items-center justify-center">
          <img
            src="/assets/teknas-500ml.webp"
            alt="TEKNAS Turpentine Oil 500ML Bottle"
            width={887}
            height={1774}
            className="w-40 sm:w-48 md:w-56 lg:w-64 h-auto object-contain drop-shadow-[20px_30px_35px_rgba(0,0,0,0.38)] select-none"
          />
        </div>
      </div>
    </>
  );
}
