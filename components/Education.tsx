import React from 'react';
import AnimatedSection from './AnimatedSection';
import AnimatedHeading from './animatedheading';

const Education = () => {
  return (
    <AnimatedSection id="education" data-color="#6B5E4A" className="min-h-screen container mx-auto px-6 py-24 flex items-center">
      <div className="w-full max-w-4xl mx-auto">
      <AnimatedHeading text="Education" animationType="typewriter" className="animate-item text-5xl md:text-6xl font-bold text-[--color-accent-khaki] mb-12" />
        <div className="animate-item border-l-2 border-[--color-accent-ochre] pl-8 py-4">
          <p className="text-sm text-gray-400 mb-1">Expected May 2025</p>
          <h3 className="text-2xl font-semibold text-[--color-primary-text] mb-2">Bachelor of Science in Computer Science</h3>
          <p className="text-lg text-[--color-accent-khaki]">FAST National University of Computer and Emerging Sciences, Islamabad</p>
          <p className="mt-4 text-gray-300">
            A comprehensive curriculum focused on core computer science principles, software engineering, and artificial intelligence, with hands-on project-based learning.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Education;