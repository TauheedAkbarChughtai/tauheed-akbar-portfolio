// src/components/BuildingHeading.tsx

import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger);

const BuildingHeading = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const headingEl = headingRef.current;
    if (!headingEl) return;

    const timer = setTimeout(() => {
      const mySplitText = new SplitText(headingEl, { type: "chars" });
      const chars = mySplitText.chars;

      // THE FIX: Make the heading visible before starting the animation.
      // We use gsap.set for efficiency.
      gsap.set(headingEl, { visibility: "visible" });

      const ctx = gsap.context(() => {
        gsap.from(chars, {
          duration: 1.2,
          opacity: 0,
          stagger: {
            each: 0.05,
            from: "random"
          },
          x: () => gsap.utils.random(-300, 300),
          y: () => gsap.utils.random(-150, 150),
          rotation: () => gsap.utils.random(-90, 90),
          ease: "power2.out",
          scrollTrigger: {
            trigger: headingEl,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        });
      }, headingEl);

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <h2
      ref={headingRef}
      className="animate-item text-4xl md:text-5xl font-bold text-[--color-accent-khaki] mb-6"
      style={{ visibility: 'hidden' }}
    >
      Building with Purpose
    </h2>
  );
};

export default BuildingHeading;