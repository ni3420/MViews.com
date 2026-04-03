import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import authservice from '../../SupaBase/auth';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Login as signIn } from "../../Store/authslice";
import { toast, Toaster } from 'react-hot-toast';
import AuthNavbar from './AuthNavbar';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    setLoading(true);
    const toastId = toast.loading("Authenticating...");
    
    try {
      const response = await authservice.SignIn(data);
      
      // Supabase returns { data, error }. We need the user from data.
      const user = response?.data?.user || response?.user;

      if (user) {
        dispatch(signIn(user));
        toast.success("Welcome back!", { id: toastId });
        navigate("/");
      } else {
        toast.error("Invalid credentials", { id: toastId });
      }
    } catch (error) {
      toast.error(error.message || "Login failed", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <AuthNavbar/>
    <div className="min-h-screen w-full flex bg-zinc-950 text-white">
      <Toaster position="top-center" />
      
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2000" 
          alt="Cinema Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-transparent" />
        
        <div className="relative z-10 m-auto p-12 max-w-lg">
          <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none mb-6">
            Unlock the <span className="text-blue-600">Universe</span> of Cinema.
          </h1>
          <p className="text-zinc-400 text-lg font-medium leading-relaxed">
            Join thousands of movie enthusiasts. Rate films, create watchlists, and discover your next favorite story.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md space-y-8 bg-zinc-900/40 p-8 md:p-10 rounded-3xl border border-zinc-800 backdrop-blur-xl shadow-2xl">
          
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black uppercase tracking-tight">Welcome Back</h2>
            <p className="text-zinc-500 mt-2 font-medium">Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-500 ml-1">Email Address</label>
              <input
                type="email"
                disabled={loading}
                placeholder="name@company.com"
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                className={`w-full bg-zinc-950 border ${errors.email ? 'border-red-500' : 'border-zinc-800'} text-white px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all disabled:opacity-50`}
              />
              {errors.email && <p className="text-red-500 text-xs font-bold mt-1 ml-1">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Password</label>
                <button type="button" className="text-[10px] font-black uppercase text-blue-500 hover:underline">Forgot Password?</button>
              </div>
              <input
                type="password"
                disabled={loading}
                placeholder="••••••••"
                {...register("password", { 
                  required: "Password is required",
                  minLength: { value: 6, message: "Minimum 6 characters" }
                })}
                className={`w-full bg-zinc-950 border ${errors.password ? 'border-red-500' : 'border-zinc-800'} text-white px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all disabled:opacity-50`}
              />
              {errors.password && <p className="text-red-500 text-xs font-bold mt-1 ml-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 uppercase text-xs tracking-[0.2em] mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-800"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-zinc-900 px-4 text-zinc-600 font-bold">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button type="button" className="flex items-center justify-center gap-2 bg-zinc-950 border border-zinc-800 py-3 rounded-xl hover:bg-zinc-800 transition-all font-bold text-sm">
              <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-4 h-4" alt="Google" /> Google
            </button>
            <button type="button" className="flex items-center justify-center gap-2 bg-zinc-950 border border-zinc-800 py-3 rounded-xl hover:bg-zinc-800 transition-all font-bold text-sm">
              <img src="https://www.svgrepo.com/show/448234/linkedin.svg" className="w-4 h-4" alt="LinkedIn" /> LinkedIn
            </button>
          </div>

          <p className="text-center text-zinc-500 text-sm">
            Don't have an account? <button type="button" className="text-blue-500 font-bold hover:underline" onClick={()=>navigate('/register')}>Create Account</button>
          </p>

        </div>
      </div>
    </div>
    </>
  );
};

export default Login;