import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import movieService from '../Api/Api';

const Hero_Section = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ['trendingHero'],
    queryFn: () => movieService.getPopular(),
  });

  if (isLoading || !data?.results) {
    return <div className="h-[70vh] md:h-[85vh] w-full bg-zinc-900 animate-pulse" />;
  }

  const movie = data.results[0];
  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  return (
    <div className="relative h-[75vh] md:h-[85vh] w-full overflow-hidden bg-black">
      <div className="absolute inset-0">
        <img 
          src={backdropUrl} 
          alt={movie.title}
          className="h-full w-full object-cover object-top md:object-center w-80 transition-transform duration-1000 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent md:bg-gradient-to-r md:from-black md:via-black/60 md:to-transparent" />
      </div>

      <div className="relative h-full max-w-[1400px] mx-auto px-6 flex flex-col justify-end md:justify-center pb-12 md:pb-0 text-white">
        <h1 className="text-3xl md:text-7xl font-black max-w-3xl mb-4 uppercase italic tracking-tighter leading-none drop-shadow-2xl">
          {movie.title || movie.name}
        </h1>
        
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-yellow-500 text-black px-2 py-0.5 rounded text-[10px] md:text-xs font-black uppercase tracking-widest shadow-lg">
            ★ {movie.vote_average.toFixed(1)}
          </span>
          <span className="text-zinc-300 font-bold text-xs md:text-sm">
            {movie.release_date?.split('-')[0]}
          </span>
          <span className="text-zinc-500 text-[10px] uppercase font-black tracking-widest border border-zinc-800 px-2 rounded">
            Ultra HD
          </span>
        </div>

        <p className="text-sm md:text-lg text-zinc-300 max-w-xl line-clamp-3 md:line-clamp-4 mb-8 font-medium leading-relaxed">
          {movie.overview}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="group bg-white text-black px-8 py-3 md:py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-xl"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 group-hover:scale-125 transition-transform">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch Now
          </button>
          
          <button 
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="bg-zinc-800/40 backdrop-blur-xl text-white px-8 py-3 md:py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-zinc-700/60 transition-all border border-zinc-700/50 flex items-center justify-center"
          >
            More Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero_Section;