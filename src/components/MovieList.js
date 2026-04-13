import "../index.css"
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  // console.log(movies[0]?.poster_path);

    // if (!movies || movies.length === 0) return <h1>Loading...</h1>;

  // console.log(movies[0].poster_path, "in return");
  return (
    <div className="px-6 ">
      <h1 className="text-lg md:text-3xl py-4 text-white">{title}</h1>
      <div className="flex overflow-x-scroll invisible:scroll-x no-scrollbar">
        <div className="flex">
          {movies?.map((movie) => (
            <MovieCard key={movie.id} posterPath={movie?.poster_path} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
