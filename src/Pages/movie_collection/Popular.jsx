// Trending.jsx
import SwiperContainer from '../../Componets/SwiperConatiner';
import { useQuery } from '@tanstack/react-query';
import movieService from '../../Api/Api';

const Popular = () => {
  const { data, isLoading } = useQuery({
    queryKey:['popular'],
    queryFn:()=>movieService.getPopular()
  })

  return (
    <SwiperContainer 
      title="Popular Movies" 
      movies={data?.results} 
      isLoading={isLoading} 
    />
  );
};

export default Popular