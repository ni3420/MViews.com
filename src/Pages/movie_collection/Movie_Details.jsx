import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import movieService from '../../Api/Api';
import Related from './Related';
import Movie_Video_Gallery from './Movies_Videos_Gallery';
import WatchlistService from '../../SupaBase/watchlist';
import { useSelector } from "react-redux";
import toast, { Toaster } from 'react-hot-toast'; // Import Toast

const Movie_Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector(state => state.auth.userData);
const user_id=user?.user.id
  
  // Extracting the correct user ID path from your Redux state

  const { data: movie, isLoading, error } = useQuery({
    queryKey: ['movieDetails', id],
    queryFn: () => movieService.getMovieDetails(id),
  });

  if (isLoading) return <div className="h-screen bg-black flex items-center justify-center text-white italic tracking-widest">Loading Theater...</div>;
  if (error) return <div className="h-screen bg-black flex items-center justify-center text-red-500 font-bold">Error loading movie.</div>;

  const mainTrailer = movie?.videos?.results?.find(v => v.type === "Trailer") || movie?.videos?.results?.[0];
  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  const Addmovies = async () => {
    if (!user_id) {
      return toast.error("Please login to use watchlist", {
        style: { background: '#18181b', color: '#fff', border: '1px solid #27272a' }
      });
    }

    // Start a loading toast that resolves when the database call finishes
    const toastId = toast.loading('Adding to watchlist...');

    try {
      const response = await WatchlistService.CreateWatchlist(movie, user_id);
      console.log(response)
      
      if (response?.error) {
        // Handle specific Supabase duplicate error (23505)
        if (response.error.code === '23505') {
          toast.error("Already in your watchlist!", { id: toastId });
        } else {
          throw new Error(response.error.message);
        }
      } else {
        toast.success(`${movie.title} added!`, { 
          id: toastId,
          icon: '🔖',
          style: { background: '#18181b', color: '#fff', border: '1px solid #3b82f6' }
        });
      }
    } catch (err) {
      toast.error("Failed to add movie", { id: toastId });
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Toast Container - Place this anywhere in the return */}
      <Toaster position="bottom-center" reverseOrder={false} />

      {/* 1. TOP HERO SECTION */}
      <div className="bg-black pt-24 pb-12">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row gap-6">

          <div className="flex-grow aspect-video bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800/50">
            {mainTrailer ? (
              <iframe
                src={`https://www.youtube.com/embed/${mainTrailer.key}?rel=0&modestbranding=1&autoplay=0`}
                title="Main Trailer"
                className="w-full h-full"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-600 italic">No Trailer Available</div>
            )}
          </div>

          <div className="lg:w-[380px] space-y-4">
            <div className="bg-zinc-900/40 backdrop-blur-sm p-8 rounded-2xl border border-zinc-800 h-full flex flex-col justify-center">
              <h1 className="text-4xl font-black mb-3 uppercase tracking-tighter leading-none italic text-yellow-500">
                {movie.title}
              </h1>
              <div className="flex items-center gap-3 text-zinc-400 font-bold text-sm mb-6">
                <span className="bg-yellow-500 text-black px-2 py-0.5 rounded text-xs">IMDb {movie.vote_average?.toFixed(1)}</span>
                <span>{movie.release_date?.split('-')[0]}</span>
                <span>{movie.runtime}m</span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed line-clamp-5 mb-8">
                {movie.overview}
              </p>
              
              {/* Updated Watchlist Button */}
              <button 
                className="w-full bg-white text-black font-black py-4 rounded-xl transition-all hover:bg-blue-600 hover:text-white active:scale-95 uppercase text-xs tracking-widest flex items-center justify-center gap-2" 
                onClick={Addmovies}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                </svg>
                Add to Watchlist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ... Rest of your component (Cast, Gallery, Related) stays the same ... */}
      <div className="max-w-[1400px] mx-auto px-6 mt-16 grid grid-cols-1 lg:grid-cols-4 gap-16">
         {/* Center Column: Cast & Videos */}
         <div className="lg:col-span-3 space-y-24">
           <section>
             <div className="flex items-center gap-3 mb-10">
               <div className="w-2 h-8 bg-yellow-500 rounded-full" />
               <h2 className="text-3xl font-black uppercase italic tracking-tighter">Top Cast</h2>
             </div>
             <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide">
               {movie.credits?.cast?.slice(0, 12).map((actor) => (
                 <div key={actor.id} className="flex-shrink-0 w-28 text-center group cursor-pointer" onClick={() => navigate(`/actor_info/${actor.id}`)}>
                   <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-zinc-800 mb-4 group-hover:border-yellow-500 transition-all">
                     <img
                       src={actor.profile_path ? `https://image.tmdb.org/t/p/w185${actor.profile_path}` : 'https://via.placeholder.com/185x278?text=N/A'}
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                       alt={actor.name}
                     />
                   </div>
                   <p className="text-xs font-black truncate text-white">{actor.name}</p>
                 </div>
               ))}
             </div>
           </section>
           <Movie_Video_Gallery videos={movie.videos?.results} />
           <div className="w-full mt-32 mb-20">
             <Related movieId={id} />
           </div>
         </div>
      </div>
    </div>
  );
};

export default Movie_Details;