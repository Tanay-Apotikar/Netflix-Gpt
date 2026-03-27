import Header from "./Header";
import useNowPlayingMovies from '../hooks/useNowPlayingMovies'
import { MainContainer } from "./MainContainer";
import SecondaryContainer  from "./SecondaryContainer";
import usePopularMovies from "../hooks/usePopularMovies";

const Browse = () => {
usePopularMovies();
useNowPlayingMovies();
  return (
    <div>
      <Header />
      <MainContainer />
      <SecondaryContainer />
    </div>
  );
};

export default Browse;
