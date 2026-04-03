import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast, { Toaster } from 'react-hot-toast';
import WatchlistService from '../../SupaBase/watchlist';

const Watchlist = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [movies, setMovies] = useState([]);
  const [deletingId, setDeletingId] = useState(null); // Track which movie is being deleted
  const [showConfirm, setShowConfirm] = useState(null); // For mobile cancel/confirm modal

  const user = useSelector(state => state.auth.userData);
  const user_id = user?.user.id

  useEffect(() => {
    const init = async () => {
      // if (!user_id) {
      //   toast.error("Please login to view your watchlist", {
      //     style: { background: '#18181b', color: '#fff', border: '1px solid #27272a' }
      //   });
        
      
      const movieResponse = await WatchlistService.getWatchlist(user_id);
      if (movieResponse?.data) setMovies(movieResponse.data);
    };
    init();
  }, [user_id,navigate]);

  // --- DELETE MUTATION ---
  const deleteMutation = useMutation({
    mutationFn: (id) => WatchlistService.DeleteWatchlist(id),
    onMutate: (id) => {
      setDeletingId(id);
    },
    onSuccess: (_, id) => {
      setMovies((prev) => prev.filter((m) => m.movie_id !== id));
      toast.success('Removed from Watchlist', {
        style: { background: '#18181b', color: '#fff', border: '1px solid #27272a' },
      });
      setDeletingId(null);
      setShowConfirm(null);
    },
    onError: () => {
      toast.error('Failed to remove movie');
      setDeletingId(null);
    }
  });

  const handleRemoveClick = (movie, e) => {
    e.stopPropagation();
    // On mobile, show confirmation. On desktop, delete immediately.
    if (window.innerWidth < 768) {
      setShowConfirm(movie);
    } else {
      deleteMutation.mutate(movie.movie_id);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-20 pt-24 px-4 md:px-12">
      <Toaster position="bottom-center" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-8 bg-blue-600 rounded-full" />
              <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">My Watchlist</h1>
            </div>
            <p className="text-zinc-500 font-medium ml-5 text-sm md:text-base">
              {movies.length} titles saved
            </p>
          </div>
        </div>

        {movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
            {movies.map((movie) => (
              <div 
                key={movie.movie_id}
                onClick={() => navigate(`/movie/${movie.movie_id}`)}
                className={`group relative cursor-pointer transition-opacity duration-300 ${deletingId === movie.movie_id ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="relative aspect-[2/3] rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 group-hover:border-blue-500 transition-all">
                  <img 
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Remove Button (Desktop: Hover | Mobile: Always visible slightly) */}
                  <div className="absolute inset-0 bg-black/40 md:bg-transparent md:group-hover:bg-black/60 transition-all flex flex-col justify-end p-2 md:p-4">
                    <button 
                      onClick={(e) => handleRemoveClick(movie, e)}
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl text-[10px] font-black uppercase tracking-widest backdrop-blur-md transition-all flex items-center justify-center gap-2"
                    >
                      {deletingId === movie.movie_id ? (
                        <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : "Remove"}
                    </button>
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="font-bold text-xs md:text-sm truncate">{movie.title}</h3>
                  <p className="text-zinc-500 text-[10px] font-black uppercase">{movie.year} • ★ {movie.rating}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center border-2 border-dashed border-zinc-900 rounded-3xl">
            <h2 className="text-xl font-bold text-zinc-600">Your list is empty</h2>
            <button onClick={() => navigate('/')} className="mt-4 text-blue-500 font-black text-xs tracking-widest uppercase">Browse Movies</button>
          </div>
        )}
      </div>

      {/* --- MOBILE CONFIRMATION MODAL --- */}
      {showConfirm && (
        <div className="fixed inset-0 z-[1000] flex items-end justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-3xl p-6 animate-in slide-in-from-bottom-10">
            <h3 className="text-lg font-black uppercase italic mb-2">Remove from list?</h3>
            <p className="text-zinc-400 text-sm mb-6">Are you sure you want to remove <span className="text-white font-bold">"{showConfirm.title}"</span>?</p>
            
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => deleteMutation.mutate(showConfirm.movie_id)}
                className="w-full bg-red-600 py-4 rounded-2xl font-black uppercase text-xs tracking-widest"
              >
                {deleteMutation.isPending ? "Deleting..." : "Yes, Remove"}
              </button>
              <button 
                onClick={() => setShowConfirm(null)}
                className="w-full bg-zinc-800 py-4 rounded-2xl font-black uppercase text-xs tracking-widest text-zinc-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Watchlist;