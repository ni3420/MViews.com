import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

import movieService from '../../Api/Api';
import MovieCard from '../../Componets/MovieCard';

const Related = ({ movieId }) => {
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ['relatedMovies', movieId],
    queryFn: () => movieService.getRecommendations(movieId),
    enabled: !!movieId,
  });

  if (isLoading) return (
    <div className="w-full px-4 md:px-12 py-10 bg-black">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[...Array(16)].map((_, i) => (
          <div key={i} className="aspect-[2/3] bg-zinc-900 animate-pulse rounded-xl" />
        ))}
      </div>
    </div>
  );

  if (error || !data?.results?.length) return null;

  // Show exactly 16 movies (4 rows of 4)
  const relatedMovies = data.results.slice(0, 16);

  return (
    <section className="w-full py-16 px-4 md:px-12 bg-black border-t border-zinc-900">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Title */}
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-white uppercase tracking-tighter">
            More Like This
          </h2>
          <div className="h-1.5 w-20 bg-blue-600 mt-2 rounded-full"></div>
        </div>

        {/* 4x4 Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
          {relatedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Bottom Full-Width "View More" Button */}
        {/* <div className="mt-16">
          <button 
            onClick={() => navigate(`/search?related_to=${movieId}`)}
            className="w-full py-5 bg-zinc-900 border border-zinc-800 rounded-2xl text-white font-black text-xl hover:bg-zinc-800 hover:border-blue-600 hover:text-blue-500 transition-all duration-300 flex items-center justify-center gap-4 uppercase tracking-widest"
          >
            Explore All Recommendations
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default Related;