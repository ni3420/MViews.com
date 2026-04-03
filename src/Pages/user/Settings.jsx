import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast';
import authService from '../../SupaBase/auth'; 
import ProfileService from '../../SupaBase/profiles';
import { Logout as logout } from '../../Store/authslice';

const Settings = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const user = useSelector((state) => state.auth.userData);
  const user_id = user?.user?.id || user?.id || user?.data?.session?.user?.id;
  
  const [passwords, setPasswords] = useState({
    newPassword: '',
    confirmPassword: ''
  });

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (!user_id) return toast.error("You must be logged in");
    if (passwords.newPassword !== passwords.confirmPassword) {
      return toast.error("Passwords do not match");
    }
    if (passwords.newPassword.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    const toastId = toast.loading("Updating security...");
    try {
      await authService.UpdatePassword(passwords.newPassword);
      toast.success("Password updated successfully!", { id: toastId });
      setPasswords({ newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error(error.message || "Failed to update password", { id: toastId });
    }
  };

  const processAccountDeletion = async (toastId) => {
    try {
      if (!user_id) throw new Error("User ID is missing");

      await ProfileService.DeleteProfile(user_id);
      
      await authService.SignOut();
      
      dispatch(logout());
      
      toast.success("Account deleted successfully", { id: toastId });
      navigate('/signup');
    } catch (error) {
      console.error("Deletion Error:", error);
      toast.error(`Error: ${error.message || "Deletion failed"}`, { id: toastId });
    }
  };

  const handleDeleteAccount = () => {
    if (!user_id) return toast.error("No active session found");

    toast((t) => (
      <div className="flex flex-col gap-3 p-1">
        <span className="text-sm font-bold text-white leading-tight">
          Are you sure? This will permanently delete your watchlist and profile.
        </span>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              const deleting = toast.loading("Wiping data...");
              // FIXED: Added await here so the loading toast knows when to finish/error
              await processAccountDeletion(deleting);
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-colors"
          >
            Yes, Delete
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    ), {
      duration: 6000,
      style: { background: '#09090b', border: '1px solid #27272a', borderRadius: '1.5rem' }
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-28 pb-20 px-6 font-sans">
      <Toaster position="bottom-right" />
      
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-1.5 h-10 bg-blue-600 rounded-full" />
          <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">Settings</h1>
        </div>

        <div className="space-y-10">
          <section className="bg-zinc-900/40 border border-zinc-800/50 rounded-[2.5rem] p-8 backdrop-blur-2xl shadow-2xl">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-8 flex items-center gap-3">
              <span className="text-base">🔒</span> Security & Authentication
            </h2>
            
            <form onSubmit={handlePasswordUpdate} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">New Password</label>
                  <input 
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-sm focus:border-blue-600 outline-none transition-all placeholder:text-zinc-800"
                    value={passwords.newPassword}
                    onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Confirm Identity</label>
                  <input 
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-sm focus:border-blue-600 outline-none transition-all placeholder:text-zinc-800"
                    value={passwords.confirmPassword}
                    onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="bg-white text-black px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-xl shadow-white/5"
              >
                Update Security Credentials
              </button>
            </form>
          </section>

          <section className="bg-zinc-900/40 border border-zinc-800/50 rounded-[2.5rem] p-8">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-8 flex items-center gap-3">
              <span className="text-base">🎬</span> Experience Preferences
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-5 bg-zinc-950/50 rounded-3xl border border-zinc-900">
                <div>
                  <p className="text-sm font-bold text-zinc-200">Adult Content (18+)</p>
                  <p className="text-[10px] text-zinc-600 uppercase tracking-tight mt-1">Show restricted titles in search results</p>
                </div>
                <input type="checkbox" className="w-5 h-5 accent-blue-600" />
              </div>
              
              <div className="flex items-center justify-between p-5 bg-zinc-950/50 rounded-3xl border border-zinc-900">
                <div>
                  <p className="text-sm font-bold text-zinc-200">Email Notifications</p>
                  <p className="text-[10px] text-zinc-600 uppercase tracking-tight mt-1">Weekly digest of your watchlist movies</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600" />
              </div>
            </div>
          </section>

          <section className="bg-red-950/5 border border-red-900/10 rounded-[2.5rem] p-8">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-red-600 mb-4 flex items-center gap-3">
              <span className="text-base">⚠️</span> Terminal Zone
            </h2>
            <p className="text-xs text-zinc-600 mb-8 leading-relaxed max-w-md">
              Deleting your account is irreversible. All your watchlist data and profile information will be purged.
            </p>
            <button 
              onClick={handleDeleteAccount}
              className="group border border-red-900/30 text-red-600 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-red-600 hover:text-white transition-all shadow-lg"
            >
              Terminate Account
            </button>
          </section>
        </div>

        <div className="mt-20 pt-10 border-t border-zinc-900 text-center">
          <p className="text-[9px] font-black text-zinc-800 uppercase tracking-[0.5em]">
            MV. Theater Engine v2.0.4 • CINEMATIC ENCRYPTION ACTIVE
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;