import React from "react";

import { useSelector } from "react-redux";
import MovieList from "./MovieList";
const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);
  // console.log(movies.trending);
  return (
    movies.nowPlayingMovies && (
      <div className="w-screen  bg-black">
        <div className="mt-0 md:-mt-52 pl-4 md:pl-12 relative z-20">
          <MovieList title={"Trending"} movies={movies.trendingMovies} />
          <MovieList title={"Now Playing "} movies={movies.nowPlayingMovies} />
          <MovieList title={"Top Rated"} movies={movies.topRatedMovies} />
          <MovieList title={"Popular "} movies={movies.popularMovies} />
          <MovieList title={"Upcomming "} movies={movies.upcommingMovies} />
          {/* <MovieList title={"Horrer"} movies={movies.nowPlayingMovies} /> */}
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
