import React, { useState, useEffect } from "react";
import Search from "../ui/Search";
import Movies from "./Movies";
import Filter from "../ui/filter";
import Skeleton from "../ui/skeleton";

const Movie = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("default");
  const api = (`https://www.omdbapi.com/?apikey=2ade860f`);
  const searchTerms = [
    "The Lion King",
    "Beauty and the Beast",
    "Aladdin",
    "Frozen",
    "Moana",
    "The Greatest Showman",
    "Frozen 2",
    "The Little Mermaid",
    "Remember the Titans",
    "Lilo & Stitch",
    "Inside Out 2",
    "Inside Out",
    "Toy Story",
    "Finding Nemo",
    "Moana 2",
    "Remember the Titans",
    "The Greatest Showman",
    "Batman",
    "Spiderman",

  ];
  

  // Fetch 15 default movies
  async function fetchMovies() {
    setLoading(true);
    setError("");

    try {
      const responses = await Promise.all(
        searchTerms.map((term) =>
          fetch(`${api}&t=${encodeURIComponent(term)}&type=movie`)
            .then((response) => response.json())
        )
      );

      const validMovies = responses.filter(
        (movie) => movie.Response === "True"
      );

      setMovies(validMovies.slice(0, 25));
    } catch (error) {
      setError("Unable to load movies. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Fetch movies from the search bar
  async function searchMovies(searchTerm) {
    if (!searchTerm.trim()) {
      fetchMovies();
      return;
    }

    setLoading(true);
    setError("");

    try {
      const responses = await Promise.all([
        fetch(
          `${api}&s=${encodeURIComponent(searchTerm)}&type=movie&page=1`
        ).then((response) => response.json()),

        fetch(
          `${api}&s=${encodeURIComponent(searchTerm)}&type=movie&page=2`
        ).then((response) => response.json()),
      ]);

      const allMovies = responses.flatMap(
        (response) => response.Search || []
      );

      const uniqueMovies = allMovies.filter(
        (movie, index, array) =>
          index === array.findIndex(
            (m) => m.imdbID === movie.imdbID
          )
      );

      setMovies(uniqueMovies.slice(0, 24));
    } catch (error) {
      setError("Unable to search movies. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Load default movies when the page opens
  useEffect(() => {
    fetchMovies();
  }, []);

  const filteredMovies = [...movies];

if (filter === "A-Z") {
  filteredMovies.sort((a, b) =>
    a.Title.localeCompare(b.Title)
  );
}

if (filter === "Z-A") {
  filteredMovies.sort((a, b) =>
    b.Title.localeCompare(a.Title)
  );
}

if (filter === "newest") {
  filteredMovies.sort((a, b) =>
    parseInt(b.Year, 10) - parseInt(a.Year, 10)
  );
}

if (filter === "oldest") {
  filteredMovies.sort((a, b) =>
    parseInt(a.Year, 10) - parseInt(b.Year, 10)
  );
}

return (
  <section id="movies">
    <div className="movies__container">

      <Search searchMovies={searchMovies} />

      <Filter
        filter={filter}
        setFilter={setFilter}
      />

      {loading ? (
       <div className="movies__list">
  {Array.from({ length: 15 }, (_, index) => (
    <Skeleton key={index} />
  ))}
</div>
      ) : error ? (
        <p className="movies__message">
          {error}
        </p>
      ) : movies.length === 0 ? (
        <p className="movies__message">
          No movies found.
        </p>
      ) : (
        <Movies movies={filteredMovies} />
      )}

    </div>
  </section>
);
  
};

export default Movie;
