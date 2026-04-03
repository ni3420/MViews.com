import React, { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import movieService from '../../Api/Api';

const Search_movie = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedTerm(searchTerm), 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading } = useQuery({
    queryKey: ['searchMovies', debouncedTerm],
    queryFn: () => movieService.searchMovies(debouncedTerm),
    enabled: debouncedTerm.length > 1,
    staleTime: 1000 * 60 * 5, 
  });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowResults(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigate = (id) => {
    setShowResults(false);
    setSearchTerm('');
    navigate(`/movie/${id}`);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto px-2 md:px-0" ref={searchRef}>
      
      {/* Search Input Group */}
      <form 
        onSubmit={(e) => { e.preventDefault(); if(searchTerm) navigate(`/search?q=${searchTerm}`); setShowResults(false); }}
        className="relative flex items-center"
      >
        <div className="relative flex-grow group">
          <input
            type="text"
            placeholder="Search movies..."
            className="w-full bg-zinc-900/80 border border-zinc-800 text-white pl-12 pr-10 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-zinc-800 transition-all text-sm md:text-base placeholder:text-zinc-600"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setShowResults(true); }}
            onFocus={() => setShowResults(true)}
          />
          
          {/* Search Icon */}
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500 group-focus-within:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>

          {/* Clear Button */}
          {searchTerm && (
            <button 
              type="button"
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 8.586L2.929 1.515 1.515 2.929 8.586 10l-7.071 7.071 1.414 1.414L10 11.414l7.071 7.071 1.414-1.414L11.414 10l7.071-7.071-1.414-1.414L10 8.586z" /></svg>
            </button>
          )}
        </div>
      </form>

      {/* Results Dropdown */}
      {showResults && searchTerm.length > 1 && (
        <div className="absolute left-0 right-0 mt-2 bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-[100] backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
          
          <div className="max-h-[420px] overflow-y-auto custom-scrollbar">
            {isLoading ? (
              // Simple Skeleton Loader
              [1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-4 p-4 animate-pulse">
                  <div className="w-12 h-16 bg-zinc-900 rounded-lg" />
                  <div className="flex-grow space-y-2">
                    <div className="h-4 bg-zinc-900 rounded w-3/4" />
                    <div className="h-3 bg-zinc-900 rounded w-1/2" />
                  </div>
                </div>
              ))
            ) : data?.results?.length > 0 ? (
              data.results.slice(0, 6).map((movie) => (
                <div
                  key={movie.id} 
                  onClick={() => handleNavigate(movie.id)}
                  className="group flex items-center gap-4 p-3 hover:bg-zinc-900 transition-colors cursor-pointer border-b border-zinc-900 last:border-0"
                >
                  <img 
                    src={movie.poster_path ? `https://image.tmdb.org/t/p/w92${movie.poster_path}` : 'https://via.placeholder.com/92x138'} 
                    className="w-10 h-14 object-cover rounded-md shadow-lg group-hover:scale-105 transition-transform"
                    alt=""
                  />
                  <div className="flex-grow min-w-0">
                    <h3 className="text-zinc-100 font-bold text-sm truncate group-hover:text-blue-500 transition-colors uppercase tracking-tight">
                      {movie.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-yellow-500 text-xs font-black">★ {movie.vote_average?.toFixed(1)}</span>
                      <span className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">
                        {movie.release_date?.split('-')[0] || 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-10 text-center text-zinc-500 text-xs font-black uppercase tracking-widest">No results found</div>
            )}
          </div>

         
        </div>
      )}
    </div>
  );
};

export default Search_movie;