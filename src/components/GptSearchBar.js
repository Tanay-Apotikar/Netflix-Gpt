import React, { useRef } from "react";
import lang from "../utils/languageConstant";
import { useDispatch, useSelector } from "react-redux";
import openai from "../utils/openai";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult } from "../utils/gptSlice";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);

  // Search movie in tmdb
  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS,
    );
    const json = await data.json();

    return json.results;
  };

  const handleGptSearchClick = async () => {
    console.log(searchText.current.value);
    // make an Api call to GPT API and get Movie Result

    const gptQuery =
      "Act as a Movie Recommendation System and Suggest some movies for the query : " +
      searchText.current.value +
      "only give me name of 5 movies., coma seperated like the example result five ahead. Example Result: Sholay, Don, Goalmaal, Koi Mail Gaya, Chup Chup Ke ";
    const gptResult = await openai.chat.completions.create({
      // model: "gpt-5.2",
      model: "gpt-4o-mini",
      messages: [
        // { role: "developer", content: "Talk like a pirate." },
        { role: "user", content: gptQuery },
      ],
    });

    if (!gptResult?.choices || gptResult.choices.length === 0) {
      console.error("NO Result Found");
      return;
    }

    // Spilit will convert it into comma seprated string
    const gptMovies = gptResult.choices[0]?.message?.content.split(",");

    // For each Movie I will search TMDB API

    const promiseArray = gptMovies.map(movie => searchMovieTMDB(movie));

    const tmdbResults = await Promise.all(promiseArray);
    console.log(tmdbResults);

    dispatch(addGptMovieResult({movieName: gptMovies, movieResults: tmdbResults}));
  };
  return (
    <div className="pt-[40%] md:pt-20 flex justify-center">
      <form
        className="w-full  md:w-1/2 bg-black grid grid-cols-12"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          type="text"
          className="p-4 m-4 col-span-9"
          placeholder={lang[langKey].gptSearchPlaceHolder}
        />
        <button
          className="py-2 px-4 m-4 bg-red-700 text-white rounded-lg col-span-3"
          onClick={handleGptSearchClick}
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
