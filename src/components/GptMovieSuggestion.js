import React from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const GptMovieSuggestion = () => {
  const gpt = useSelector((store) => store.gpt);
  const { movieResults, movieName } = gpt;

  if (!movieName) return null;
  return (
    <div className="p-2 m-2 bg-black text-white bg-opacity-90" >
      <div>
        {movieName.map((movieName , index) => (
          <MovieList
            key={movieName}
            title={movieName}
            movies={movieResults[index]}
          />
        ))}
      </div>
     
    </div>
  );
};

export default GptMovieSuggestion;
