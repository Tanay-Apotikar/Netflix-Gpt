import React from "react";
import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import  VideoBcakground  from "./VideoBcakground";

export const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);


  if (!movies) return;

  const mainMovies = movies[4]


  const { original_title, overview, id } = mainMovies;

  return (
    <div className="pt-[30%] bg-black md:bg-transparent md:pt-0">
      <VideoTitle title={original_title} overview={overview} />
      <VideoBcakground movieId={id} />
    </div>
  );
};
