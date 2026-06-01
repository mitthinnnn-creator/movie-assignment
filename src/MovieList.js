import React from "react";

function MovieList({ movies, onSelect }) {
  return (
    <div className="movies-grid">
      {movies.map((movie) => (
        <div
          key={movie.id}
          className="movie-card"
          onClick={() => onSelect(movie.id)}
        >
          <h3>{movie.title}</h3>

          <p>{movie.tagline || "No tagline available"}</p>

          <p>Rating: {movie.vote_average}/10</p>
        </div>
      ))}
    </div>
  );
}

export default MovieList;