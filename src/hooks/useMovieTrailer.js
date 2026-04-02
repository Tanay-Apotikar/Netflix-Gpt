import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";

const useMovietrailer = (movieId) => {
  const dispatch = useDispatch();

  // Fetch trailer video && updating the store with trailer video data
  const getMovieVideos = async () => {
    const data = await fetch(
      // "https://api.themoviedb.org/3/movie/1523145/videos?language=en-US",
      "https://api.themoviedb.org/3/movie/" +
        movieId +
        "/videos?language=en-US",
      API_OPTIONS,
    );

    const json = await data.json();
    console.log(json, "trailer Data");

    const filterData = json.results.filter((video) => video.type === "Trailer");
    const trailer = filterData.length === 0 ? filterData[0] : json.results[0];

    dispatch(addTrailerVideo(trailer));
  };

  useEffect(() => {
    getMovieVideos();
  }, []);
};

export default useMovietrailer;
