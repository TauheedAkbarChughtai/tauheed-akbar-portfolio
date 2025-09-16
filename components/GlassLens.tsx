// src/components/GlassLens.tsx

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

const LENS_SIZE = 180;
const LENS_RADIUS = LENS_SIZE / 2;

const GlassLens: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const lensRef = useRef<HTMLDivElement>(null);
    const fixedContentRef = useRef<HTMLDivElement>(null);
    const scrollableContentRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);
    
    const hoveredElRef = useRef<Element | null>(null);
    const hoveredSkillRef = useRef<Element | null>(null);
    const skillsContainerRef = useRef<Element | null>(null);

    const childrenArray = React.Children.toArray(children);
    const fixedChild = childrenArray[0];
    const scrollableChildren = childrenArray.slice(1);

    useEffect(() => {
        const checkMobile = () => {
            const isMobileDevice = window.innerWidth < 768;
            setIsMobile(isMobileDevice);
            if(isMobileDevice) {
                document.body.classList.add('mobile-cursor');
                document.body.classList.remove('glass-lens-active');
            } else {
                document.body.classList.remove('mobile-cursor');
                document.body.classList.add('glass-lens-active');
            }
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (isMobile) return;

        const lens = lensRef.current;
        const fixedContent = fixedContentRef.current;
        const scrollableContent = scrollableContentRef.current;
        if (!lens || !fixedContent || !scrollableContent) return;
        
        skillsContainerRef.current = document.getElementById('skills-container');

        const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const mouse = { x: pos.x, y: pos.y };

        const xSetLens = gsap.quickSetter(lens, "left", "px");
        const ySetLens = gsap.quickSetter(lens, "top", "px");
        const leftSetFixed = gsap.quickSetter(fixedContent, "left", "px");
        const topSetFixed = gsap.quickSetter(fixedContent, "top", "px");
        const originSetFixed = gsap.quickSetter(fixedContent, "transformOrigin");
        const leftSetScrollable = gsap.quickSetter(scrollableContent, "left", "px");
        const topSetScrollable = gsap.quickSetter(scrollableContent, "top", "px");
        const originSetScrollable = gsap.quickSetter(scrollableContent, "transformOrigin");

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };
        window.addEventListener("mousemove", handleMouseMove);

        const ticker = gsap.ticker.add(() => {
            const dt = 1.0 - Math.pow(1.0 - 0.15, gsap.ticker.deltaRatio());
            pos.x += (mouse.x - pos.x) * dt;
            pos.y += (mouse.y - pos.y) * dt;
            
            xSetLens(pos.x - LENS_RADIUS);
            ySetLens(pos.y - LENS_RADIUS);
            
            const scrollY = window.scrollY;
            const newLeft = LENS_RADIUS - pos.x;
            const newTopFixed = LENS_RADIUS - pos.y;
            leftSetFixed(newLeft);
            topSetFixed(newTopFixed);
            originSetFixed(`${pos.x}px ${pos.y}px`);
            const newTopScrollable = LENS_RADIUS - pos.y - scrollY;
            leftSetScrollable(newLeft);
            topSetScrollable(newTopScrollable);
            originSetScrollable(`${pos.x}px ${pos.y + scrollY}px`);

            const elBelow = document.elementFromPoint(mouse.x, mouse.y);
            
            const newHoveredEl = elBelow?.closest('a, button');
            if (hoveredElRef.current !== newHoveredEl) {
                hoveredElRef.current?.classList.remove('manual-hover');
                newHoveredEl?.classList.add('manual-hover');
                hoveredElRef.current = newHoveredEl || null;
            }

            const newHoveredSkill = elBelow?.closest('.skill-tag');
            if (hoveredSkillRef.current !== newHoveredSkill) {
                hoveredSkillRef.current?.classList.remove('manual-hover-skill');
                newHoveredSkill?.classList.add('manual-hover-skill');
                
                if (newHoveredSkill) {
                    skillsContainerRef.current?.classList.add('skills-container-focused');
                } else {
                    skillsContainerRef.current?.classList.remove('skills-container-focused');
                }
                
                hoveredSkillRef.current = newHoveredSkill || null;
            }
        });
        
        const initialScrollY = window.scrollY;
        gsap.set(lens, { left: pos.x - LENS_RADIUS, top: pos.y - LENS_RADIUS });
        gsap.set(fixedContent, { 
            left: LENS_RADIUS - pos.x, 
            top: LENS_RADIUS - pos.y,
            transformOrigin: `${pos.x}px ${pos.y}px`
        });
        gsap.set(scrollableContent, { 
            left: LENS_RADIUS - pos.x, 
            top: LENS_RADIUS - pos.y - initialScrollY,
            transformOrigin: `${pos.x}px ${pos.y + initialScrollY}px`
        });

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            hoveredElRef.current?.classList.remove('manual-hover');
            hoveredSkillRef.current?.classList.remove('manual-hover-skill');
            skillsContainerRef.current?.classList.remove('skills-container-focused');
            gsap.ticker.remove(ticker);
        };
    }, [isMobile]);

    if (isMobile) {
        return <div className="relative">{children}</div>;
    }

    return (
        <div className="relative">
            <div>{children}</div>
            
            <div
                ref={lensRef}
                className="fixed top-0 left-0 pointer-events-none"
                style={{
                    width: `${LENS_SIZE}px`,
                    height: `${LENS_SIZE}px`,
                    zIndex: 999,
                }}
            >
                <div
                    className="absolute inset-[2px] rounded-full"
                    style={{
                        overflow: 'hidden',
                        filter: 'url(#glass-distortion)',
                        backgroundColor: 'var(--color-background-dark)',
                        clipPath: 'circle(50% at 50% 50%)',
                    }}
                >
                    <div
                        ref={fixedContentRef}
                        className="absolute"
                        style={{ 
                          width: '100vw', 
                          transform: 'scale(1.08)',
                        }}
                    >
                        {fixedChild}
                    </div>
                     <div
                        ref={scrollableContentRef}
                        className="absolute"
                        style={{ 
                          width: '100vw', 
                          transform: 'scale(1.08)',
                        }}
                    >
                        {scrollableChildren}
                    </div>
                </div>

                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        border: '2px solid rgba(255, 255, 255, 0.25)',
                    }}
                />

                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '6px',
                    height: '6px',
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
                    borderRadius: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 1
                }}></div>
            </div>
        </div>
    );
};

export default GlassLens;