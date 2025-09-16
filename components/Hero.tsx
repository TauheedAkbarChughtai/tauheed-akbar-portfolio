// src/components/Hero.tsx

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

const Hero = () => {
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const text1 = text1Ref.current;
    const text2 = text2Ref.current;
    if (!text1 || !text2) return;

    // Split the text into words for animation
    const split1 = new SplitText(text1, { type: 'words' });
    const split2 = new SplitText(text2, { type: 'words' });

    gsap.set(split1.words, { y: 20, opacity: 0 });
    gsap.set(split2.words, { y: 20, opacity: 0 });

    const tl = gsap.timeline({ repeat: -1 });

    // Animate English In
    tl.to(split1.words, {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out'
    })
    // Animate English Out
    .to(split1.words, {
        y: -20,
        opacity: 0,
        stagger: 0.05,
        duration: 0.6,
        ease: 'power3.in'
    }, "+=3")
    // Animate Urdu In
    .to(split2.words, {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out'
    }, "-=0.5")
    // Animate Urdu Out
    .to(split2.words, {
        y: -20,
        opacity: 0,
        stagger: 0.05,
        duration: 0.6,
        ease: 'power3.in'
    }, "+=3");

    return () => {
        split1.revert();
        split2.revert();
        tl.kill();
    };
  }, []);

  return (
    <section className="h-screen flex items-center justify-center text-center relative">
      <div className="hero-text-container" style={{ transform: 'perspective(800px) rotateX(15deg)' }}>
        <h1
          ref={text1Ref}
          // THE FIX: Added responsive font sizes for mobile
          className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-(--color-primary-text) leading-none"
        >
          Hi, I'm Tauheed
        </h1>
        <h1
          ref={text2Ref}
          // THE FIX: Added matching responsive font sizes for mobile
          className="absolute inset-0 text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-(--color-primary-text) leading-none"
          lang="ur"
          dir="rtl"
        >
          السلام علیکم میں توحید ہوں
        </h1>
      </div>
    </section>
  );
};

export default Hero;