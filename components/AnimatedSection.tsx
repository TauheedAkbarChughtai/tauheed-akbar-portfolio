// src/components/AnimatedSection.tsx (REPLACE ENTIRE FILE)

import React, { useRef, useEffect, FC, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
}

const AnimatedSection: FC<AnimatedSectionProps> = ({ children, className, id }) => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const sectionElement = sectionRef.current;
        if (!sectionElement) return;

        // This is the only logic we need: animate the content items in.
        const animatedElements = sectionElement.querySelectorAll(".animate-item");
        const anim = gsap.fromTo(animatedElements,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.25,
                ease: 'power3.out',
                stagger: 0.2,
                scrollTrigger: {
                    trigger: sectionElement,
                    start: 'top 80%', // Animate when section is 80% from the top
                    toggleActions: 'play none none none',
                }
            }
        );

        return () => {
            anim.kill();
        };
    }, []);

    // No more complex relative/fixed containers. Just a simple section.
    return (
        <section ref={sectionRef} id={id} className={className}>
            {children}
        </section>
    );
};

export default AnimatedSection;