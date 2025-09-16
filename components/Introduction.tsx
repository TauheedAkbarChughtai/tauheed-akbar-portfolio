// src/components/Introduction.tsx

import React from 'react';
import AnimatedSection from './AnimatedSection';
import { Canvas } from '@react-three/fiber';
import WarpImage from './WarpImage';
import BuildingHeading from './BuildingHeading';

const myImageUrl = '/profile-picture.jpg';

const Introduction = () => {
  return (
    <AnimatedSection id="introduction" data-color="#3C6157" className="min-h-screen container mx-auto px-6 py-24 flex items-center justify-center">
       <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-center gap-y-10">

        {/* Column 1: Text Content */}
        <div className="md:order-1 order-2 md:w-1/2">
          
          <BuildingHeading />

          <div className="animate-item text-lg text-gray-300 leading-relaxed space-y-4">
            <p>
              I'm a self-motivated Computer Science graduate with a deep passion for mastering new technologies. My journey has led me to explore the intersection of creativity and logic, resulting in a unique skill set that spans Generative AI, Machine Learning, Digital Marketing, and animation.
            </p>
            <p>
              I thrive on challenges and possess strong problem-solving skills, enabling me to quickly self-learn and adapt to meet any project's requirements. I'm driven to build solutions that are not only functional but also engaging and impactful.
            </p>
          </div>
        </div>

        {/* Column 2: The Vertical Line */}
        {/* THE FIX: Replaced the old classes with the correct Tailwind v4 arbitrary value syntax for color with opacity */}
        <div className="animate-item hidden md:block h-48 w-px bg-[var(--color-accent-ochre)/0.5] md:order-2 order-none md:mx-8"></div>
        
        {/* Column 3: The Image */}
        <div className="animate-item w-full md:w-1/2 h-[60vh] md:order-3 order-1">
            <Canvas camera={{ position: [0, 0, 1.5], fov: 50 }}>
                <WarpImage imageUrl={myImageUrl} />
            </Canvas>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Introduction;