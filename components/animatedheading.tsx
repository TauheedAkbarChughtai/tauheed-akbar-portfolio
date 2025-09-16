// src/components/AnimatedHeading.tsx

import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger);

// THE FIX: Added 'typewriter' and 'slideUp' animation types
type AnimationType = 'cascade' | 'reveal' | 'scaleIn' | 'typewriter' | 'slideUp';

interface AnimatedHeadingProps {
  text: string;
  animationType: AnimationType;
  className?: string;
}

const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({ text, animationType, className }) => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const headingEl = headingRef.current;
    if (!headingEl) return;

    let mySplitText: SplitText | null = null;
    let animation: gsap.core.Tween | gsap.core.Timeline | null = null;
    let revealCover: HTMLDivElement | null = null;

    const timer = setTimeout(() => {
      gsap.set(headingEl, { visibility: 'visible' });

      if (animationType === 'cascade') {
        mySplitText = new SplitText(headingEl, { type: 'chars' });
        animation = gsap.from(mySplitText.chars, {
          y: -80, opacity: 0, stagger: 0.05, duration: 1, ease: 'power2.out',
        });
      } else if (animationType === 'reveal') {
        headingEl.innerHTML = `<div class="relative inline-block overflow-hidden"><div class="reveal-text" style="display: inline-block;">${text}</div></div>`;
        const revealText = headingEl.querySelector('.reveal-text') as HTMLElement;
        revealCover = document.createElement('div');
        revealCover.className = 'absolute top-0 left-0 w-full h-full origin-left';
        revealCover.style.backgroundColor = 'var(--accent-ochre)';
        revealText?.parentElement?.appendChild(revealCover);
        const tl = gsap.timeline();
        tl.from(revealCover, { scaleX: 0, duration: 0.8, ease: 'power2.inOut' })
          .from(revealText, { y: 50, duration: 0.7, ease: 'power2.out' }, '-=0.5')
          .to(revealCover, { scaleX: 0, origin: 'right', duration: 0.8, ease: 'power2.inOut' });
        animation = tl;
      } else if (animationType === 'scaleIn') {
        animation = gsap.from(headingEl, {
          scale: 1.2, opacity: 0, duration: 1.5, ease: 'power3.out',
        });
      } else if (animationType === 'typewriter') {
        // NEW ANIMATION: Typewriter effect
        mySplitText = new SplitText(headingEl, { type: 'chars' });
        // Hide all characters initially
        gsap.set(mySplitText.chars, { opacity: 0 });
        animation = gsap.to(mySplitText.chars, {
          opacity: 1,
          duration: 0.1,
          stagger: 0.1, // Animate one character at a time
          ease: 'none',
        });
      } else if (animationType === 'slideUp') {
        // NEW ANIMATION: Staggered slide-up by word
        mySplitText = new SplitText(headingEl, { type: 'words' });
        animation = gsap.from(mySplitText.words, {
          y: 60,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power2.out',
        });
      }

      if (animation) {
        ScrollTrigger.create({
          trigger: headingEl, start: 'top 80%', animation: animation, toggleActions: 'play none none reverse',
        });
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      if (mySplitText) mySplitText.revert();
      if (revealCover) revealCover.remove();
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === headingEl) st.kill();
      });
    };
  }, [text, animationType]);

  return <h2 ref={headingRef} className={className} style={{ visibility: 'hidden' }}>{text}</h2>;
};

export default AnimatedHeading;