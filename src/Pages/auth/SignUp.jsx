import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import authservice from '../../SupaBase/auth';
import toast, { Toaster } from 'react-hot-toast';
import { useDispatch,useSelector } from 'react-redux';
import {Login} from "../../Store/authslice"
import AuthNavbar from './AuthNavbar';
const SignUp = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.userData);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    const toastId = toast.loading("Creating your account...");
    setIsSubmitting(true);

    try {
      const response = await authservice.SignUp(data);

      if (response?.error) {
        throw new Error(response.error.message || "Registration failed");
      }

      toast.success("Account created! Please sign in.", { id: toastId });
      
      setTimeout(() => {
        dispatch(Login(user))
        navigate('/');
      }, 2000);

    } catch (err) {
      toast.error(err.message || "An unexpected error occurred", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-zinc-950 text-white font-sans">
    <AuthNavbar/>
      <Toaster position="top-center" reverseOrder={false} />

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-black uppercase tracking-tighter italic text-blue-600">
              Join the <span className="text-white">Verse</span>
            </h2>
            <p className="text-zinc-500 mt-2 font-medium italic">Your cinematic journey starts here.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 ml-1">Full Name</label>
              <input
                type="text"
                placeholder="Nitin Saini"
                {...register("username", { required: "Name is required" })}
                className={`w-full bg-zinc-900 border ${errors.username ? 'border-red-500' : 'border-zinc-800'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-600 transition-all text-sm`}
              />
              {errors.username && <p className="text-[10px] text-red-500 ml-1 font-bold">{errors.username.message}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 ml-1">Email Address</label>
              <input
                type="email"
                placeholder="name@example.com"
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Invalid email format"
                  }
                })}
                className={`w-full bg-zinc-900 border ${errors.email ? 'border-red-500' : 'border-zinc-800'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-600 transition-all text-sm`}
              />
              {errors.email && <p className="text-[10px] text-red-500 ml-1 font-bold">{errors.email.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 ml-1">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register("password", { 
                    required: "Required", 
                    minLength: { value: 8, message: "Min 8 chars" } 
                  })}
                  className={`w-full bg-zinc-900 border ${errors.password ? 'border-red-500' : 'border-zinc-800'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-600 transition-all text-sm`}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 ml-1">Confirm</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register("confirmPassword", { 
                    validate: value => value === password || "Match fail" 
                  })}
                  className={`w-full bg-zinc-900 border ${errors.confirmPassword ? 'border-red-500' : 'border-zinc-800'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-600 transition-all text-sm`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full ${isSubmitting ? 'bg-blue-800' : 'bg-blue-600 hover:bg-blue-700'} text-white font-black py-4 rounded-xl transition-all uppercase text-xs tracking-widest mt-4 shadow-xl shadow-blue-600/10 flex items-center justify-center gap-2`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </>
              ) : "Create Account"}
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-900"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
              <span className="bg-zinc-950 px-4 text-zinc-600 font-black">Or Sign Up With</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 bg-zinc-900 border border-zinc-800 py-3.5 rounded-xl hover:bg-zinc-800 transition-all group">
              <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5 group-hover:scale-110 transition-transform" alt="Google" />
              <span className="text-xs font-bold text-zinc-300">Google</span>
            </button>

            <button className="flex items-center justify-center gap-3 bg-zinc-900 border border-zinc-800 py-3.5 rounded-xl hover:bg-zinc-800 transition-all group">
              <img src="https://www.svgrepo.com/show/448234/linkedin.svg" className="w-5 h-5 group-hover:scale-110 transition-transform" alt="LinkedIn" />
              <span className="text-xs font-bold text-zinc-300">LinkedIn</span>
            </button>
          </div>

          <p className="text-center text-zinc-600 text-xs font-bold uppercase tracking-wide">
            Member already? <Link to="/login" className="text-white hover:text-blue-500 transition-colors">Sign In</Link>
          </p>

        </div>
      </div>

      <div className="hidden lg:flex lg:w-1/2 relative bg-zinc-900">
        <img 
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2000" 
          alt="Cinema Hall" 
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-zinc-950 via-transparent to-transparent" />
        <div className="relative z-10 m-auto p-16 text-right">
          <h2 className="text-6xl font-black uppercase italic leading-none mb-4 tracking-tighter">
            Build Your <br /> <span className="text-blue-600">Watchlist.</span>
          </h2>
          <p className="text-zinc-500 text-lg max-w-sm ml-auto font-medium">
            Join the community and keep track of every movie you've ever seen.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;