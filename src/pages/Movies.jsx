import React from "react";
import { Link } from "react-router-dom";
import noPoster from "../assets/noPoster.png";

const Movies = ({ movies }) => {
  return (
    <div className="movies__list">
      {movies.slice(0, 15).map((movie) => (
        <Link
          to={`/movie/${movie.imdbID}`}
          key={movie.imdbID}
          className="movie__link"
        >
          <div className="movie__card">
            
            <img
  src={movie.Poster && movie.Poster !== "N/A" 
    ? movie.Poster 
    : noPoster}
  alt={movie.Title}
  className="movie__poster"
  onError={(event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = noPoster;
  }}
/>

            <h3 className="movie__title">
              {movie.Title}
            </h3>

            <p className="movie__year">
              {movie.Year}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Movies;