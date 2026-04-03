// Trending.jsx
import SwiperContainer from '../../Componets/SwiperConatiner';
import { useQuery } from '@tanstack/react-query';
import movieService from '../../Api/Api';

const Trending = () => {
  const { data, isLoading } = useQuery({
    queryKey:['trending'],
    queryFn:()=>movieService.getTrending()
  })

  return (
    <SwiperContainer 
      title="Trending Now" 
      movies={data?.results} 
      isLoading={isLoading} 
    />
  );
};

export default Trending