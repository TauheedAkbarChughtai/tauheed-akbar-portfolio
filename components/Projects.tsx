// src/components/Projects.tsx

import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection'; // We will use this for all animations
import VideoModal from './VideoModal';
import AnimatedHeading from './animatedheading';

const projects = [
  {
    title: 'Nazar - AI Cataract Detection System',
    description: 'Engineered a computer vision system to classify cataracts from eye images using a smartphone, achieving 96.4% validation accuracy and a 0.99 F1-score by fine-tuning a ResNet50 model.',
    tech: ['Python', 'PyTorch', 'ResNet50', 'OpenCV'],
    videoLoopSrc: '/videos/nazar_loop.mp4',
    videoShowcaseSrc: '/videos/nazar_showcase.mp4'
  },
  {
    title: 'Amanah - Web3 Wallet',
    description: 'Engineered a complete EVM-compatible, end-to-end, non-custodial browser extension wallet from scratch.',
    tech: ['JavaScript', 'Node.js', 'Ethers.js', 'MongoDB'],
    videoLoopSrc: '/videos/amanah_loop.mp4',
    videoShowcaseSrc: '/videos/amanah_showcase.mp4'
  },
  {
    title: 'Multimodal RAG Chatbot',
    description: 'Built a multimodal RAG system to process and query both text and images from PDF documents, utilizing Sentence-Transformers, CLIP, and ChromaDB with a Gradio web UI.',
    tech: ['Python', 'ChromaDB', 'CLIP', 'Gradio', 'Transformers'],
    videoLoopSrc: '/videos/rag_loop.mp4',
    videoShowcaseSrc: '/videos/rag_showcase.mp4'
  },
  {
    title: 'NewsAI - Personalized Summarization & Recommendation',
    description: 'Developed an integrated system for news summarization (T5-small) and recommendation (Sentence-BERT & FAISS) on the large-scale MIND dataset, enabling real-time similarity search.',
    tech: ['Python', 'T5', 'S-BERT', 'Docker', 'FAISS'],
    videoLoopSrc: '/videos/newsai_loop.mp4',
    videoShowcaseSrc: '/videos/newsai_showcase.mp4'
  }
  
  
];

const Projects = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // THE FIX: All custom GSAP logic has been removed from this component.
  // We will let AnimatedSection do all the work.

  return (
    <>
      {/* Title Panel */}
      <AnimatedSection id="projects" data-color="#3C6157" className="h-screen flex flex-col justify-center items-center text-center container mx-auto px-6">
          {/* THE FIX: We apply the 'animate-item' class that AnimatedSection looks for */}
          <div className="animate-item">
          <AnimatedHeading text="Projects Showcase" animationType="scaleIn" className="text-5xl md:text-7xl font-bold text-[--color-accent-khaki] mb-4" />
              <p className="text-xl text-gray-400">Scroll to explore my work.</p>
          </div>
      </AnimatedSection>

      {/* We map each project to ITS OWN AnimatedSection for individual animation */}
      {projects.map((project, index) => (
        <AnimatedSection key={index} className="h-screen flex justify-center items-center container mx-auto px-6">
          <div className="animate-item grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full max-w-6xl">
            <div className="rounded-lg overflow-hidden border border-white/10 shadow-2xl">
              <video
                src={project.videoLoopSrc}
                autoPlay loop muted playsInline
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col text-left">
              <h3 className="text-3xl font-semibold text-[--color-primary-text] mb-3">{project.title}</h3>
              <p className="text-gray-300 mb-6 flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map(t => (
                  <span key={t} className="bg-[--color-accent-ochre] bg-opacity-40 text-[--color-accent-khaki] text-xs font-medium px-3 py-1 rounded-full">{t}</span>
                ))}
              </div>
              <button
                onClick={() => setActiveVideo(project.videoShowcaseSrc)}
                className="mt-auto bg-transparent border border-[--color-accent-khaki] text-[--color-accent-khaki] px-4 py-2 rounded-md hover:bg-[--color-accent-khaki] hover:text-[--color-background-dark] transition-colors duration-300 self-start"
              >
                View Full Showcase
              </button>
            </div>
          </div>
        </AnimatedSection>
      ))}
      
      <VideoModal 
        videoSrc={activeVideo} 
        onClose={() => setActiveVideo(null)} 
      />
    </>
  );
};

export default Projects;