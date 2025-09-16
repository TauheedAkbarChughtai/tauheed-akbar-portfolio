import React from 'react';
import AnimatedSection from './AnimatedSection';
import AnimatedHeading from './animatedheading';

const experiences = [
    {
    date: 'Aug 2024 – Jun 2025',
    title: 'Animator',
    company: 'GGP Studio',
    description: 'Animated documentary segments and created map animations and data visualizations using Adobe After Effects, Premiere Pro, and Geolayers.'
  },
  {
    date: 'Sep 2024 – Mar 2025',
    title: 'Marketing Manager',
    company: 'QuickFix',
    description: 'Designed and executed an integrated marketing campaign leveraging Google Ads and local ads, achieving high conversion rates and driving significant customer acquisition.'
  },
  {
    date: 'Sep 2022 – Jun 2024',
    title: 'Digital Marketing Manager',
    company: 'Fifth Estate',
    description: 'Spearheaded a data-driven SEO and social media strategy that increased monthly website users by over 400%.'
  },
  {
    date: 'Jul 2022 – Aug 2022',
    title: 'AI Intern',
    company: 'STech.ai',
    description: 'Authored a research proposal for an AI-driven ophthalmology solution, detailing a computer vision approach for disease detection to present to CIH Ignite, and fine-tuned a pre-trained TensorFlow model on a large-scale proprietary dataset for image analysis tasks.'
  }
];

const Experience = () => {
  return (
    <AnimatedSection id="experience"  data-color="#8A7F6C" className="min-h-screen container mx-auto px-6 py-24 flex items-center">
      <div className="w-full max-w-4xl mx-auto">
      <AnimatedHeading text="Experience" animationType="slideUp" className="animate-item text-5xl md:text-6xl font-bold text-[--color-accent-khaki] mb-12" />
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="animate-item border-l-2 border-[--color-accent-ochre] pl-8 py-4">
              <p className="text-sm text-gray-400 mb-1">{exp.date}</p>
              <h3 className="text-2xl font-semibold text-[--color-primary-text] mb-2">{exp.title}</h3>
              <p className="text-lg text-[--color-accent-khaki]">{exp.company}</p>
              <p className="mt-4 text-gray-300">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Experience;