import React from 'react'
import NavBar from '../../Componets/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../../Componets/Footer'
const Home = () => {
  return (
    <div className="h-screen w-full bg-zinc-950 ">
     <NavBar/>
     <Outlet/>
     <Footer/>
    </div>
  )
}

export default Home