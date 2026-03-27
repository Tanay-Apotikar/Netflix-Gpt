import React from "react";

import { useSelector } from "react-redux";
import MovieList from "./MovieList";
const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);
  return (
    movies.nowPlayingMovies && (
      <div className="w-screen  bg-black">
        <div className="-mt-52 pl-12 relative z-20">
          <MovieList title={"Now Playing "} movies={movies.nowPlayingMovies} />
          <MovieList title={"Tranding "} movies={movies.nowPlayingMovies} />
          <MovieList title={"Popular "} movies={movies.addPopularMovies} />
          <MovieList title={"Upcomming "} movies={movies.nowPlayingMovies} />
          <MovieList title={"Horrer"} movies={movies.nowPlayingMovies} />
        </div>
        {/* 
    MovieList - popular
    MovieCard* n
    movieList - Trending
    MovieList - Horrer
     */}
      </div>
    )
  );
};

export default SecondaryContainer;
