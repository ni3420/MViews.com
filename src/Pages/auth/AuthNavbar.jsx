import React from 'react';
import { useNavigate } from 'react-router-dom';

const AuthNavbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center pointer-events-none">
      <div 
        className="pointer-events-auto cursor-pointer flex items-center gap-2 group"
        onClick={() => navigate('/')}
      >
        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30 group-hover:scale-110 transition-transform duration-300">
          <span className="text-white font-black italic text-xs">MV</span>
        </div>
        <span className="text-white font-black italic uppercase tracking-tighter text-xl group-hover:text-blue-500 transition-colors">
          MViews.com
        </span>
      </div>

      <button 
        onClick={() => navigate('/')}
        className="pointer-events-auto flex items-center gap-2 bg-zinc-900/40 hover:bg-zinc-800/60 border border-white/10 px-5 py-2.5 rounded-2xl backdrop-blur-md transition-all group shadow-2xl"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="text-zinc-500 group-hover:text-blue-500 transition-colors"
        >
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-200">
          Home
        </span>
      </button>
    </nav>
  );
};

export default AuthNavbar;