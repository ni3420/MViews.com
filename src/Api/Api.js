import axios from "axios";
import { confi } from "../confi/confi";

const apiClient = axios.create({
  baseURL: confi.Api_url,
  params: {
    api_key: confi.Api_key,
  },
});

const movieService = {
  getPopular: async (page = 1) => {
    const response = await apiClient.get('/movie/popular', { params: { page } });
    return response.data;
  },
  getTopRated: async (page = 1) => {
    const response = await apiClient.get('/movie/top_rated', {
      params: { page }
    });
    return response.data;
  },
  getUpcoming: async (page = 1) => {
  const response = await apiClient.get('/movie/upcoming', {
    params: { 
      page,

    }
  });
  return response.data;
},


  searchMovies: async (query, page = 1) => {
    const response = await apiClient.get('/search/movie', { params: { query, page } });
    return response.data;
  },



  getMovieDetails: async (movieId) => {
    const response = await apiClient.get(`/movie/${movieId}`, {
      params: { append_to_response: 'videos,credits' }
    });
    return response.data;
  },

  getSimilarMovies: async (movieId) => {
    const response = await apiClient.get(`/movie/${movieId}/similar`);
    return response.data;
  },

  getRecommendations: async (movieId) => {
    const response = await apiClient.get(`/movie/${movieId}/recommendations`);
    return response.data;
  },

  getActorDetails: async (personId) => {
    const response = await apiClient.get(`/person/${personId}`);
    return response.data;
  },

  getActorMovies: async (personId) => {
    const response = await apiClient.get(`/person/${personId}/movie_credits`);
    return response.data;
  },
  getTrending: async () => {
    const response = await apiClient.get('/trending/movie/day');
    return response.data;
  }

  
};

export default movieService;