import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-black text-blue-600 tracking-tighter uppercase italic">
              MViews<span className="text-white">.com</span>
            </Link>
            <p className="text-zinc-500 leading-relaxed max-w-xs">
              Your ultimate destination for discovering movies, tracking your favorites, and exploring the cinematic world. Powered by TMDB API.
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'IG', 'GH'].map((social) => (
                <button key={social} className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-blue-600 hover:text-white text-zinc-400 transition-all duration-300 font-bold text-xs">
                  {social}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Explore</h3>
            <ul className="space-y-4 text-zinc-500">
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Home</Link></li>
              <li><Link to="/trending" className="hover:text-blue-500 transition-colors">Trending</Link></li>
              <li><Link to="/popular" className="hover:text-blue-500 transition-colors">Popular</Link></li>
              <li><Link to="/top-rated" className="hover:text-blue-500 transition-colors">Top Rated</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">My Library</h3>
            <ul className="space-y-4 text-zinc-500">
              <li><Link to="/watchlist" className="hover:text-blue-500 transition-colors">My Watchlist</Link></li>
              <li><Link to="/history" className="hover:text-blue-500 transition-colors">Viewing History</Link></li>
              <li><Link to="/settings" className="hover:text-blue-500 transition-colors">Settings</Link></li>
              <li><Link to="/help" className="hover:text-blue-500 transition-colors">Help Center</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Stay Updated</h3>
            <p className="text-zinc-500 text-sm mb-4">Get the latest movie news and updates.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-600 transition-colors text-white"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg text-sm transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-sm">
            © 2026 <span className="text-zinc-400 font-medium">MViews</span>. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-zinc-600">
            <Link to="/privacy" className="hover:text-zinc-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-zinc-400">Terms of Service</Link>
            <Link to="/cookies" className="hover:text-zinc-400">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;