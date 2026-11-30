import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const api = "https://www.omdbapi.com/?apikey=2ade860f";

  useEffect(() => {
    async function fetchMovieDetails() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${api}&i=${id}`);
        const data = await response.json();

        // OMDb can return a response with Response: "False" for an invalid ID.
        if (data.Response === "False") {
          setError(data.Error || "Movie not found.");
          setMovie(null);
        } else {
          setMovie(data);
        }
      } catch (err) {
        setError("Could not load movie details. Please try again.");
        setMovie(null);
      } finally {
        setLoading(false);
      }
    }

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error || !movie) {
    return <h2>{error || "Movie not found."}</h2>;
  }

  return (
    <section id="movie__details">
       <button
      className="movie__back"
      onClick={() => navigate(-1)}
    >
      <FontAwesomeIcon icon={faArrowLeft} />
      Back
    </button>
      <div className="movie__details--container">
        <img src={movie.Poster} alt={movie.Title} />

        <div className="movie__details--info">
          <h1>{movie.Title}</h1>
          <p>Year: {movie.Year}</p>
          <p>IMDb Rating: {movie.imdbRating}/10</p>
          <p>Genre: {movie.Genre}</p>
          <p>Runtime: {movie.Runtime}</p>
          <p>Director: {movie.Director}</p>
          <p>Actors: {movie.Actors}</p>
          <p>Plot: {movie.Plot}</p>
        </div>
      </div>
    </section>
  );
};

export default MovieDetails;
