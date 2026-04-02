import Header from "./Header";
import useNowPlayingMovies from '../hooks/useNowPlayingMovies'
import { MainContainer } from "./MainContainer";
import SecondaryContainer  from "./SecondaryContainer";
import usePopularMovies from "../hooks/usePopularMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useUpcommingMovies from "../hooks/useUpcommingMovies";
import useTrandingMovies from "../hooks/useTrendingMovies";

const Browse = () => {
usePopularMovies();
useNowPlayingMovies();
useTopRatedMovies();
useUpcommingMovies();
useTrandingMovies();
  return (
    <div>
      <Header />
      <MainContainer />
      <SecondaryContainer />
    </div>
  );
};

export default Browse;
