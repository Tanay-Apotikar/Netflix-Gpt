import React from "react";
import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import  VideoBcakground  from "./VideoBcakground";

export const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);
  console.log(movies);

  if (!movies) return;

  const mainMovies = movies[2];


  const { original_title, overview, id } = mainMovies;

  return (
    <div>
      <VideoTitle title={original_title} overview={overview} />
      <VideoBcakground movieId={id} />
    </div>
  );
};
