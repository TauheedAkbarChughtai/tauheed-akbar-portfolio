// src/components/ScrollAnimator.tsx

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Color, ShaderMaterial } from 'three';

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimatorProps {
  isReady: boolean;
  material: ShaderMaterial | null;
}

const ScrollAnimator: React.FC<ScrollAnimatorProps> = ({ isReady, material }) => {
  useEffect(() => {
    // This effect runs whenever isReady or material changes.
    // We wait until BOTH are available.
    if (!isReady || !material) {
      console.log("SCROLL ANIMATOR: Waiting for conditions to be met...");
      return;
    }

    console.log("✅ SCROLL ANIMATOR: Conditions met! Material is ready and I have rendered. Setting up animations.");

    // By the time this code runs, all <section> elements are guaranteed to be in the DOM.
    const ctx = gsap.context(() => {
        const sections = document.querySelectorAll('section[data-color]');
        console.log(`🚀 Found ${sections.length} sections with data-color attribute.`);

        if (sections.length > 0) {
            sections.forEach((section, index) => {
                const colorValue = section.getAttribute('data-color');
                if (colorValue) {
                    console.log(`- Creating trigger for Section ${index + 1} (${section.id}) with color ${colorValue}`);
                    const targetColor = new Color(colorValue);

                    gsap.to(material.uniforms.u_color_mix.value, {
                        r: targetColor.r,
                        g: targetColor.g,
                        b: targetColor.b,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top center',
                            end: 'bottom center',
                            scrub: true,
                        }
                    });
                }
            });
        }
    });

    return () => {
        console.log("🧹 Cleaning up GSAP context from ScrollAnimator.");
        ctx.revert();
    };

  }, [isReady, material]); // The dependency array ensures this runs at the correct time.

  // This component renders nothing to the screen. It is a controller.
  return null;
};

export default ScrollAnimator;