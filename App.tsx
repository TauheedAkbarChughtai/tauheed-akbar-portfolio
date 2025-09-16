// src/App.tsx

import React, { Suspense, useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Color } from 'three';
import { useSmoothScroll } from './hooks/useSmoothScroll';

// Import all of your page components
import GlassLens from './components/GlassLens';
import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';

const FlowingBackground = React.lazy(() => import('./components/FlowingBackground'));

gsap.registerPlugin(ScrollTrigger);

export default function App() {
    useSmoothScroll();
    const [isBackgroundReady, setIsBackgroundReady] = useState(false);
    
    // We will store the material in a ref, but it will be set by the callback.
    const backgroundMaterialRef = useRef<any>(null);

    // This is the callback function that FlowingBackground will call.
    const handleMaterialReady = useCallback((material: any) => {
        console.log("✅ APP.TSX: Received 'onMaterialReady' signal from background!", material);
        backgroundMaterialRef.current = material;
        setIsBackgroundReady(true); // Set the flag to trigger the animation setup
    }, []);

    // This useEffect now runs ONLY when isBackgroundReady becomes true.
    useEffect(() => {
        if (!isBackgroundReady || !backgroundMaterialRef.current) {
            console.log("APP.TSX: Waiting for background to be ready...");
            return;
        }

        console.log("🚀 APP.TSX: Background is ready! Setting up GSAP color transitions...");

        const ctx = gsap.context(() => {
            const sections = document.querySelectorAll('section[data-color]');
            console.log(`Found ${sections.length} sections with data-color attribute.`);

            sections.forEach((section, index) => {
                const colorValue = section.getAttribute('data-color');
                if (colorValue) {
                    console.log(`- Creating trigger for Section ${index + 1} (${section.id}) with color ${colorValue}`);
                    const targetColor = new Color(colorValue);

                    gsap.to(backgroundMaterialRef.current.uniforms.u_color_mix.value, {
                        r: targetColor.r,
                        g: targetColor.g,
                        b: targetColor.b,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top center',
                            end: 'bottom center',
                            scrub: true,
                            onEnter: () => console.log(`➡️ Entering section: ${section.id}`),
                            onLeaveBack: () => console.log(`⬆️ Leaving back section: ${section.id}`),
                        }
                    });
                }
            });
        });
        
        return () => {
            console.log("🧹 APP.TSX: Cleaning up GSAP context.");
            ctx.revert();
        };

    }, [isBackgroundReady]); // The dependency array is the key to this pattern!

    return (
        <>
            <Suspense fallback={<div className="fixed inset-0 bg-[--background-dark]" />}>
                {/* *** THE FIX IS HERE: We pass `onMaterialReady`, NOT `ref` *** */}
                <FlowingBackground onMaterialReady={handleMaterialReady} />
            </Suspense>
            
            <main className="relative z-10">
                <GlassLens>
                    <Header />
                    <div className="flex flex-col">
                        <Hero />
                        <Introduction />
                        <Education />
                        <Experience />
                        <Skills />
                        <Projects />
                        <footer className="text-center p-16 text-gray-400 text-sm space-y-4">
                            <div className="flex justify-center space-x-6">
                                <a href="mailto:tauheedakbarchughtai@gmail.com" className="hover:text-[--accent-khaki] transition-colors">Email</a>
                                <a href="https://linkedin.com/in/tauheedakbar" target="_blank" rel="noopener noreferrer" className="hover:text-[--accent-khaki] transition-colors">LinkedIn</a>
                                <a href="https://github.com/TauheedAkbarChughtai" target="_blank" rel="noopener noreferrer" className="hover:text-[--accent-khaki] transition-colors">GitHub</a>
                            </div>
                            <p>&copy; {new Date().getFullYear()} Tauheed Akbar. All rights reserved.</p>
                        </footer>
                    </div>
                </GlassLens>
            </main>
        </>
    );
}