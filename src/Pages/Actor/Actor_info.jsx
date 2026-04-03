import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import movieService from '../../Api/Api';
import MovieCard from '../../Componets/MovieCard';

const Actor_info = () => {
  const { id } = useParams();

  // Fetch Actor Bio/Details
  const { data: actor, isLoading: isActorLoading } = useQuery({
    queryKey: ['actorDetails', id],
    queryFn: () => movieService.getActorDetails(id),
  });

  // Fetch Actor's Movies (Credits)
  const { data: credits, isLoading: isMoviesLoading } = useQuery({
    queryKey: ['actorMovies', id],
    queryFn: () => movieService.getActorMovies(id),
  });

  if (isActorLoading || isMoviesLoading) {
    return <div className="h-screen bg-black flex items-center justify-center text-blue-600">Loading Actor Profile...</div>;
  }

  const profileUrl = actor.profile_path 
    ? `https://image.tmdb.org/t/p/h632${actor.profile_path}` 
    : 'https://via.placeholder.com/500x750?text=No+Image';

  // Sort movies by popularity and take top 12
  const knownFor = credits?.cast?.sort((a, b) => b.popularity - a.popularity).slice(0, 12) || [];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Profile & Bio */}
        <div className="flex flex-col md:flex-row gap-12 mb-20">
          {/* Left: Actor Image */}
          <div className="w-full md:w-80 flex-shrink-0">
            <img 
              src={profileUrl} 
              alt={actor.name} 
              className="w-full rounded-2xl shadow-2xl border border-zinc-800 object-cover aspect-[2/3]"
            />
            
            {/* Personal Info Sidebar */}
            <div className="mt-8 space-y-4 bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
              <h3 className="text-xl font-bold border-b border-zinc-800 pb-2">Personal Info</h3>
              <div>
                <p className="text-zinc-500 text-sm">Known For</p>
                <p className="text-white font-medium">{actor.known_for_department}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-sm">Birthday</p>
                <p className="text-white font-medium">{actor.birthday || 'N/A'}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-sm">Place of Birth</p>
                <p className="text-white font-medium">{actor.place_of_birth || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Right: Biography */}
          <div className="flex-1">
            <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter">
              {actor.name}
            </h1>
            <h2 className="text-2xl font-bold text-blue-600 mb-4">Biography</h2>
            <p className="text-zinc-300 leading-relaxed text-lg whitespace-pre-line">
              {actor.biography || `We don't have a biography for ${actor.name} yet.`}
            </p>
          </div>
        </div>

        {/* Bottom Section: Known For (Movies Grid) */}
        <div className="border-t border-zinc-900 pt-16">
          <div className="mb-10">
            <h2 className="text-3xl font-black uppercase tracking-tighter">Known For</h2>
            <div className="h-1.5 w-20 bg-blue-600 mt-2 rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {knownFor.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Actor_info;