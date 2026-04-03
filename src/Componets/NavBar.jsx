import React, { useState } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import authservice from "../SupaBase/auth";
import { Logout } from "../Store/authslice";
import Search_movie from "../Pages/movie_collection/Search_movie";
import toast, { Toaster } from "react-hot-toast";

const NavBar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const authStatus = useSelector(state => !!state.auth.status);
  const userData = useSelector(state => state.auth.userData);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const toastId = toast.loading("Signing out...");
    try {
      await authservice.SignOut();
      dispatch(Logout());
      setIsSidebarOpen(false);
      toast.success("Logged out", { id: toastId });
      navigate('/login');
    } catch (error) {
      toast.error("Logout failed", { id: toastId });
    }
  };

  return (
    <>
      <Toaster position="bottom-right" />
      
      <nav className="fixed top-0 w-full h-20 bg-black/95 backdrop-blur-xl border-b border-zinc-800 z-[100] px-4 md:px-8 flex items-center justify-between">
        
        {isMobileSearchOpen ? (
          <div className="flex items-center w-full gap-2 animate-in fade-in zoom-in duration-200 md:hidden">
            <button onClick={() => setIsMobileSearchOpen(false)} className="p-2 text-zinc-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex-grow">
              <Search_movie />
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 hover:bg-zinc-800 rounded-full text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <Link to="/" className="text-xl md:text-2xl font-black text-blue-600 tracking-tighter italic">
                MViews<span className="text-white">.com</span>
              </Link>
            </div>

            <div className="hidden md:block w-full max-w-md lg:max-w-xl mx-4">
              <Search_movie />
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              <button 
                onClick={() => setIsMobileSearchOpen(true)}
                className="md:hidden p-2 text-zinc-400 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {authStatus ? (
                <Link to="/profile" className="h-9 w-9 md:h-10 md:w-10 rounded-full border-2 border-blue-600 overflow-hidden bg-zinc-900 shadow-lg shadow-blue-900/20">
                  <img 
                    src={userData?.user_metadata?.avatar_url || `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${userData?.id}`} 
                    alt="profile" 
                    className="w-full h-full object-cover"
                  />
                </Link>
              ) : (
                <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all">
                  Login
                </Link>
              )}
            </div>
          </>
        )}
      </nav>

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[1000] transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`fixed top-0 left-0 h-full w-72 bg-zinc-950 z-[1001] border-r border-zinc-800 p-6 transform transition-transform duration-300 ease-in-out ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between mb-10">
          <span className="text-xl font-black text-white italic tracking-tighter uppercase">Menu</span>
          <button onClick={() => setIsSidebarOpen(false)} className="text-zinc-500 hover:text-white p-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col gap-1 h-[calc(100%-80px)]">
          <Link to="/" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-4 px-4 py-3 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl transition-all font-bold">
            🏠 Home
          </Link>
          
          {authStatus ? (
            <>
              <Link to="/watchlist" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-4 px-4 py-3 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl transition-all font-bold">
                🔖 Watchlist
              </Link>
              <Link to="/profile" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-4 px-4 py-3 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl transition-all font-bold">
                👤 Profile
              </Link>
              <Link to="/settings" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-4 px-4 py-3 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl transition-all font-bold">
                ⚙️ Settings
              </Link>
              <div className="my-4 border-t border-zinc-900" />
              <button 
                onClick={handleLogout}
                className="mt-auto flex items-center gap-4 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all font-black uppercase text-xs tracking-[0.2em]"
              >
                🚪 Sign Out
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setIsSidebarOpen(false)} className="mt-4 flex items-center justify-center p-4 bg-blue-600/10 text-blue-500 rounded-2xl font-black uppercase text-[10px] tracking-widest border border-blue-500/20">
              Sign In to Theater
            </Link>
          )}
        </nav>
      </aside>
    </>
  );
};

export default NavBar;