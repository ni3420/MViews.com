import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <Link to={`/movie/${movie.id}`} className="group block w-full">
      <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800/50 transition-all duration-500 group-hover:border-yellow-500/50 group-hover:shadow-[0_0_30px_rgba(234,179,8,0.1)]">
        
        {/* Responsive Aspect Ratio Container */}
        <div className="aspect-[2/3] w-full overflow-hidden">
          <img 
            src={imageUrl} 
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        
        {/* Mobile-Friendly Overlay */}
        {/* Note: On touch devices, 'group-hover' triggers on the first tap */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <button className="hidden md:block bg-yellow-500 text-black py-2.5 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-white transition-colors">
            View Details
          </button>
        </div>

        {/* Floating Rating Badge */}
        {movie.vote_average > 0 && (
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-yellow-500 px-2 py-1 rounded-lg text-[10px] md:text-xs font-black border border-white/10 flex items-center gap-1 shadow-xl">
            <span className="text-[8px] md:text-[10px]">★</span>
            {movie.vote_average.toFixed(1)}
          </div>
        )}

        {/* Mobile Year Badge (Visible only on small screens) */}
        <div className="absolute bottom-2 left-2 md:hidden bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-bold text-zinc-300 uppercase">
          {movie.release_date?.split('-')[0]}
        </div>
      </div>
      
      {/* Text Info - Adjusted for Mobile Spacing */}
      <div className="mt-2 md:mt-3 px-1">
        <h3 className="text-white font-bold truncate text-sm md:text-base group-hover:text-yellow-500 transition-colors uppercase italic tracking-tighter">
          {movie.title}
        </h3>
        <p className="hidden md:block text-zinc-500 text-[10px] font-black uppercase tracking-widest mt-0.5">
          {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
        </p>
      </div>
    </Link>
  );
};

export default MovieCard;