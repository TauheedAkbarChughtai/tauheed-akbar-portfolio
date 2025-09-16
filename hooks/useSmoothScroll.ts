// src/hooks/useSmoothScroll.ts

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useSmoothScroll() {
  useEffect(() => {
    // 1. Initialize Lenis
    const lenis = new Lenis({
        lerp: 0.1, // Controls the smoothness (lower is smoother)
        smoothWheel: true,
    });

    // 2. Sync Lenis with GSAP's ticker for a unified animation loop
    lenis.on('scroll', ScrollTrigger.update);
    
    gsap.ticker.add((time) => {
      // Lenis uses milliseconds, GSAP uses seconds, but for the raf method
      // we pass the raw time value from GSAP's ticker.
      lenis.raf(time * 1000); 
    });

    gsap.ticker.lagSmoothing(0);

    // 3. Cleanup on unmount
    return () => {
      lenis.destroy();
      // Ensure all ScrollTriggers are killed to prevent memory leaks
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);
}