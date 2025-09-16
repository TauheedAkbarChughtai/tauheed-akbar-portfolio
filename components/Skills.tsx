// src/components/Skills.tsx

import React from 'react'; // We only need React itself
import AnimatedSection from './AnimatedSection';
import AnimatedHeading from './animatedheading';

const skillsData = {
  "AI/ML": ["Generative AI", "PyTorch", "TensorFlow", "NLP",  "Computer Vision", "RAG Systems", "Vector Databases"],
  "Web Development & Full-Stack": ["Wordpress/Wix/Squarespace", "React", "Typescript", "Javascript", "Node.js", "Python (Flask)", "HTML/CSS", "Three.js/R3F","GSAP Animation"],
  "Databases & DevOps": ["MongoDB", "SQL", "Docker", "Git & Github", "REST APIs"],
  "Marketing & Analytics": ["SEO", "PPC", "Social Media Marketing", "Content Strategy", "Google Analytics", "Data Visualization", "Tableau", "Spark"],
  "Creative & Design Technologies": ["Video Editing (Premiere Pro)", "GeoLayers", "Animation (After Effects)", "Graphic Design (Canva)"]
};

const Skills = () => {
  // All GSAP and useLayoutEffect logic has been removed.

  return (
    <AnimatedSection id="skills" data-color="#7A6C5A" className="min-h-screen container mx-auto px-6 py-24 flex items-center">
      {/* THE FIX: Added an ID for the lens to find this container */}
      <div id="skills-container" className="w-full max-w-4xl mx-auto">
        <AnimatedHeading text="Technical Skills" animationType="cascade" className="animate-item text-5xl md:text-6xl font-bold text-[--color-accent-khaki] mb-16" />
        <div className="space-y-12">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category} className="animate-item">
              <h3 className="text-xl font-semibold text-[--color-primary-text] mb-4 border-b-2 border-[--color-accent-ochre] pb-2">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map(skill => (
                  // We still need the 'skill-tag' class for the lens to identify it
                  <span key={skill} className="skill-tag bg-[--color-accent-jade] bg-opacity-30 text-green-200 text-sm font-medium px-4 py-2 rounded-lg">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Skills;