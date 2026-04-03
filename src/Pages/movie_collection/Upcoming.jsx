import React from 'react'
import SwiperContainer from '../../Componets/SwiperConatiner'
import { useQuery } from '@tanstack/react-query'
import movieService from '../../Api/Api'

const Upcoming = () => {
  const {data,isLoading}=useQuery({
    queryKey:["upcoming"],
    queryFn:()=>movieService.getUpcoming()
  })
  return (
     <SwiperContainer 
      title="Coming Soon" 
      movies={data?.results} 
      isLoading={isLoading} 
    />
  )
}

export default Upcoming