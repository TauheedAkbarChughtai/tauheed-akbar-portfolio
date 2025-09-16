// src/components/PageTransition.tsx
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PageTransition = () => {
    const wipeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const wipe = wipeRef.current;
        if (!wipe) return;

        // Animate the wipe element based on scroll progress
        const anim = gsap.to(wipe, {
            height: "100%",
            ease: "none",
            scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.5, // Smoothly ties the animation to the scrollbar
            }
        });

        return () => {
            anim.kill();
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, []);

    return (
        <div 
            className="fixed top-0 left-0 w-full h-0 bg-[--color-accent-khaki] z-50"
            style={{ willChange: 'height' }} // Performance optimization
            ref={wipeRef}
        />
    );
};

export default PageTransition;