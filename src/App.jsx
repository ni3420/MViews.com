import React, { useEffect, lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import authservice from './SupaBase/auth';
import { Logout, Login as signIn } from "./Store/authslice";

const Home = lazy(() => import("./Pages/public/Home"));
const Movies = lazy(() => import("./Pages/movie_collection/Movies"));
const Login = lazy(() => import("./Pages/auth/Login"));
const SignUp = lazy(() => import("./Pages/auth/SignUp"));
const Movie_Details = lazy(() => import("./Pages/movie_collection/Movie_Details"));
const Watchlist = lazy(() => import("./Pages/user/Watchlist"));
const Profile = lazy(() => import("./Pages/user/Profile"));
const Settings = lazy(() => import("./Pages/user/Settings"));
const Actor_info = lazy(() => import("./Pages/Actor/Actor_info"));
const AuthLayout = lazy(() => import('./Componets/AuthLayout'));
const Error = lazy(() => import("./Pages/public/Error"));

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const init = async () => {
      const user = await authservice.getCurrentUser();
      if (user?.data?.session) {
        dispatch(signIn(user.data.session ));
      } else {
        dispatch(Logout());
      }
    };
    init();
  }, [dispatch]);

  return (
  
    <Suspense fallback={
      <div className="h-screen w-full bg-zinc-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      
      <Routes>
        <Route path='/' element={<Home />}>
          <Route path="/" element={<Movies />} />
          
          

          <Route path='/movie/:id' element={<Movie_Details />} />
          
          <Route path='/watchlist' element={
            <AuthLayout authentication={true}>
               <Watchlist />
            </AuthLayout>
          } />

          <Route path='/profile' element={
            <AuthLayout authentication={true}>
              <Profile />
            </AuthLayout>
          } />

          <Route path='/settings' element={
            <AuthLayout authentication={true}>
              <Settings />
            </AuthLayout>
          } />

          <Route path='/actor_info/:id' element={<Actor_info />} />
          <Route path="*" element={<Error />} />
        </Route>


        <Route path="/login" element={
            <AuthLayout authentication={false}>
              <Login />
            </AuthLayout>
          } />

          <Route path="/register" element={
            <AuthLayout authentication={false}>
              <SignUp />
            </AuthLayout>
          } />
      </Routes>
    </Suspense>
  );
}

export default App;