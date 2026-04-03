import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { toast, Toaster } from "react-hot-toast";
import ProfileService from '../../SupaBase/profiles';

const Profile = () => {
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [user, setUser] = useState({
    name: "",
    bio: "",
    avatar_url: ""
  });

  const userData = useSelector(state => state.auth.userData);
  // Robust check for the user ID across different store structures
  const user_id = userData?.id || userData?.user?.id || userData?.data?.user?.id;

  useEffect(() => {
    const fetchProfile = async () => {
      // CRITICAL: Guard against 'undefined' uuid error
      if (!user_id) return;

      try {
        const data = await ProfileService.GetProfile(user_id);
        
        if (data) {
          setUser({
            name: data.name || "User",
            bio: data.bio || "",
            avatar_url: data.avatar_url || ""
          });
        }
      } catch (err) {
        // If profile doesn't exist yet, we don't necessarily want an error toast
        console.error("Profile load error:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user_id]);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file || !user_id) return;

    setUploading(true);
    const toastId = toast.loading("Uploading image...");

    try {
      // 1. Upload to Supabase Storage
      const publicUrl = await ProfileService.Avatar(user_id, file);
      
      // 2. Add cache-busting timestamp and Update Database
      const timestampUrl = `${publicUrl}?t=${new Date().getTime()}`;
      await ProfileService.UpdateProfile(user_id, { avatar_url: timestampUrl });

      // 3. Update local state
      setUser(prev => ({ ...prev, avatar_url: timestampUrl }));
      toast.success("Avatar updated!", { id: toastId });
    } catch (err) {
      toast.error("Upload failed: " + err.message, { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  const handleUpdateInfo = async () => {
    if (!user_id) return;
    const toastId = toast.loading("Saving...");

    try {
      await ProfileService.UpdateProfile(user_id, {
        name: user.name,
        bio: user.bio
      });
      
      toast.success("Profile saved!", { id: toastId });
      setIsEditing(false);
    } catch (err) {
      toast.error("Failed to update info", { id: toastId });
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">
      <div className="w-8 h-8 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] text-white p-8">
      <Toaster position="bottom-right" />
      
      <div className="max-w-2xl mx-auto bg-white/5 border border-white/10 p-8 rounded-[2rem] backdrop-blur-md shadow-2xl">
        
        {/* Avatar Section */}
        <div className="flex flex-col items-center gap-6 mb-8">
          <div className="relative group">
            <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-yellow-500 shadow-xl bg-slate-900">
              <img 
                src={user.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} 
                className={`w-full h-full object-cover transition-all duration-500 ${uploading ? 'opacity-30 blur-sm' : ''}`}
                alt="Profile"
              />
            </div>
            
            {/* Overlay only shows when editing or hovering */}
            <div 
              onClick={() => fileInputRef.current.click()}
              className="absolute inset-0 bg-black/60 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-all duration-300"
            >
              <span className="text-[10px] font-black uppercase tracking-tighter text-white">
                {uploading ? "Wait..." : "Change Image"}
              </span>
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleAvatarChange} />
          </div>
          <p className="text-[10px] font-bold text-yellow-500/50 uppercase tracking-widest">ID: {user_id?.slice(0, 8)}...</p>
        </div>

        {/* Info Section */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em] ml-1">Username</label>
            {isEditing ? (
              <input 
                className="w-full bg-black/60 border border-white/10 p-4 rounded-2xl outline-none focus:border-yellow-500 transition-colors text-sm"
                value={user.name}
                placeholder="Enter your name"
                onChange={e => setUser({...user, name: e.target.value})}
              />
            ) : (
              <p className="text-2xl font-black italic tracking-tight bg-white/5 p-4 rounded-2xl border border-white/5 uppercase">
                {user.name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em] ml-1">About Me</label>
            {isEditing ? (
              <textarea 
                rows="4"
                className="w-full bg-black/60 border border-white/10 p-4 rounded-2xl outline-none focus:border-yellow-500 transition-colors resize-none text-sm"
                value={user.bio}
                placeholder="Tell us about your movie taste..."
                onChange={e => setUser({...user, bio: e.target.value})}
              />
            ) : (
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 min-h-[100px]">
                <p className="text-gray-400 text-sm leading-relaxed italic">
                   {user.bio ? `"${user.bio}"` : "No bio set yet. Tell the community about yourself!"}
                </p>
              </div>
            )}
          </div>

          <button 
            onClick={isEditing ? handleUpdateInfo : () => setIsEditing(true)}
            disabled={uploading}
            className={`w-full font-black py-4 rounded-2xl uppercase tracking-[0.3em] text-[11px] transition-all duration-500 shadow-lg ${
              isEditing 
              ? "bg-green-600 hover:bg-green-500 text-white" 
              : "bg-yellow-500 hover:bg-yellow-400 text-black shadow-yellow-500/10"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isEditing ? "Confirm Changes" : "Edit Profile"}
          </button>
          
          {isEditing && (
            <button 
              onClick={() => setIsEditing(false)}
              className="w-full text-zinc-500 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;