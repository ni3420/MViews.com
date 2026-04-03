import React from 'react'
import Hero_Section from "../../Componets/Hero_Section"
import Popular from './Popular'
import Trending from "./Trending"
import Top_Rated from "./Top_Reted"
import Upcoming from "./Upcoming"

const Movies = () => {
  return (
    <div>
        <Hero_Section/>
        <Upcoming/>
        <Trending/>
        <Top_Rated/>
        <Popular/>
        



    </div>
  )
}

export default Movies