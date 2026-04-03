// Trending.jsx
import SwiperContainer from '../../Componets/SwiperConatiner';
import { useQuery } from '@tanstack/react-query';
import movieService from '../../Api/Api';

const Top_Rated = () => {
  const { data, isLoading } = useQuery({
    queryKey:['top_rated'],
    queryFn:()=>movieService.getTopRated()
  })

  return (
    <SwiperContainer 
      title="Top Rated Movies" 
      movies={data?.results} 
      isLoading={isLoading} 
    />
  );
};

export default Top_Rated