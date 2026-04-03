import React, { useState, useMemo } from 'react';
import Movie_Trailer from './Movie_Trailer';

const Movie_Video_Gallery = ({ videos }) => {
  const [selectedId, setSelectedId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const trailers = useMemo(() => {
    return videos?.filter(video => video.type === "Trailer").slice(0, 8);
  }, [videos]);

  const handleOpenTrailer = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  if (!trailers || trailers.length === 0) return null;

  return (
    <section className="w-full bg-black py-12 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center gap-3">
          <div className="w-1.5 h-8 bg-yellow-400 rounded-full" />
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Trailers</h2>
          <span className="text-zinc-500 font-bold text-xl">{trailers.length}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trailers.map((video) => (
            <div 
              key={video.id}
              className="group cursor-pointer"
              onClick={() => handleOpenTrailer(video.key)}
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 transition-all duration-300 group-hover:border-blue-500 shadow-lg">
                <img 
                  src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`} 
                  alt={video.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110">
                    <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                <div className="absolute bottom-2 right-2 bg-blue-600 px-2 py-0.5 rounded text-[10px] font-black text-white uppercase border border-blue-400">
                  {video.type}
                </div>
              </div>

              <h3 className="mt-3 text-white font-bold text-sm line-clamp-1 group-hover:text-blue-500 transition-colors italic">
                {video.name}
              </h3>
            </div>
          ))}
        </div>

        <Movie_Trailer 
          trailerId={selectedId} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      </div>
    </section>
  );
};

export default Movie_Video_Gallery;