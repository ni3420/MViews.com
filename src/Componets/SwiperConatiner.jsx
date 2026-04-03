import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel, Autoplay } from 'swiper/modules';
import { useNavigate } from 'react-router-dom';

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/autoplay';

const SwiperContainer = ({ title, movies, isLoading, error }) => {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="py-10 px-4 md:px-12 max-w-[2000px] mx-auto">
        <div className="h-8 w-48 bg-zinc-800 rounded animate-pulse mb-8" />
        <div className="flex gap-4 overflow-hidden">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="min-w-[150px] md:min-w-[220px] aspect-[2/3] bg-zinc-900 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) return (
    <div className="py-10 text-center text-red-500 font-black uppercase text-xs tracking-widest">
      ⚠️ Error Loading {title}
    </div>
  );

  return (
    <section className="py-6 md:py-10 bg-black overflow-hidden">
      <div className="max-w-[2000px] mx-auto px-4 md:px-12">
        
        <div className="flex justify-between items-end mb-6 md:mb-8">
          <div className="relative">
            <h2 className="text-xl md:text-3xl font-black text-white uppercase tracking-tighter italic leading-none">
              {title}
            </h2>
            <div className="h-1 w-10 bg-yellow-500 mt-2 rounded-full shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
          </div>
        </div>

        <Swiper
          modules={[FreeMode, Mousewheel, Autoplay]}
          spaceBetween={12}
          slidesPerView={2.3} 
          freeMode={true}
          mousewheel={{ forceToAxis: true }}
          grabCursor={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: { slidesPerView: 3.3, spaceBetween: 16 },
            1024: { slidesPerView: 4.3, spaceBetween: 20 },
            1280: { slidesPerView: 5.3, spaceBetween: 24 },
            1536: { slidesPerView: 6.3, spaceBetween: 28 },
          }}
          className="movie-swiper !overflow-visible"
        >
          {movies?.map((movie) => (
            <SwiperSlide key={movie.id} className="pb-4">
              <div 
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="group relative aspect-[2/3] rounded-xl md:rounded-2xl overflow-hidden cursor-pointer bg-zinc-900 border border-zinc-800/50 transition-all duration-500 hover:border-yellow-500"
              >
                <img 
                  src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'} 
                  alt={movie.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute top-2 left-2 md:top-3 md:left-3 z-10 bg-black/80 backdrop-blur-md border border-white/10 px-1.5 py-0.5 rounded-md flex items-center gap-1">
                  <span className="text-yellow-500 text-[10px]">★</span>
                  <span className="text-white text-[9px] md:text-[10px] font-bold">{movie.vote_average?.toFixed(1)}</span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 p-3 md:p-5 flex flex-col justify-end">
                  <p className="text-yellow-500 text-[8px] font-black uppercase tracking-widest mb-1">
                    {movie.release_date?.split('-')[0]}
                  </p>
                  <h3 className="text-white font-black text-xs md:text-sm uppercase italic line-clamp-1">
                    {movie.title}
                  </h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SwiperContainer;