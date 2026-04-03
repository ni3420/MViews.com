import React, { useEffect } from 'react';

const Movie_Trailer = ({ trailerId, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen || !trailerId) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/95 "
        onClick={onClose}
      />

      <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 animate-in zoom-in duration-200">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-[2010] bg-zinc-900/80 hover:bg-white hover:text-black text-white w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <iframe
          src={`https://www.youtube.com/embed/${trailerId}?autoplay=1&modestbranding=1&rel=0`}
          title="Movie Trailer Player"
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; "
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default Movie_Trailer;