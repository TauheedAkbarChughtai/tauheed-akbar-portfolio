// src/components/VideoModal.tsx

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface VideoModalProps {
  videoSrc: string | null;
  onClose: () => void;
}

const VideoModal: React.FC<VideoModalProps> = ({ videoSrc, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const modalElement = modalRef.current;
    const videoElement = videoRef.current;

    if (videoSrc && modalElement) {
      document.body.style.overflow = 'hidden';
      gsap.to(modalElement, { 
        autoAlpha: 1, 
        duration: 0.4, 
        ease: 'power2.out',
        onComplete: () => {
          videoElement?.play().catch(e => console.error("Video play failed:", e));
        }
      });
    }
  }, [videoSrc]);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    
    const modalElement = modalRef.current;
    const videoElement = videoRef.current;
    
    videoElement?.pause();

    if (modalElement) {
      gsap.to(modalElement, {
        autoAlpha: 0,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          document.body.style.overflow = '';
          onClose();
          setIsClosing(false);
        },
      });
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isClosing]);

  if (!videoSrc) {
    return null;
  }

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[1000] bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center invisible cursor-auto"
      onClick={handleClose}
    >
      <div 
        className="relative w-full max-w-4xl p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          controls
          className="w-full h-auto rounded-lg shadow-2xl"
          style={{ maxHeight: '85vh' }}
        />
        {/* THE FIX: Enhanced the styling of the close button for better visibility and interaction */}
        <button
          onClick={handleClose}
          className="absolute -top-4 -right-4 z-10 w-12 h-12 bg-black/30 border border-white/20 text-white rounded-full text-3xl font-light flex items-center justify-center hover:bg-white/20 transition-all cursor-pointer"
          aria-label="Close video"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default VideoModal;