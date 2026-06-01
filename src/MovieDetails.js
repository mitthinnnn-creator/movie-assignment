import React from "react";

function MovieDetails({ movie, onBack }) {
  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <button
        onClick={onBack}
        style={{
          padding: "10px 15px",
          marginBottom: "20px",
          cursor: "pointer"
        }}
      >
        ← Back to Movies
      </button>

      <h1>{movie.title}</h1>

      <p>
        <strong>Tagline:</strong>{" "}
        {movie.tagline ? movie.tagline : "N/A"}
      </p>

      <p>
        <strong>Original Title:</strong>{" "}
        {movie.original_title}
      </p>

      <p>
        <strong>Overview:</strong>{" "}
        {movie.overview}
      </p>

      <p>
        <strong>Release Date:</strong>{" "}
        {movie.release_date}
      </p>

      <p>
        <strong>Runtime:</strong>{" "}
        {movie.runtime} minutes
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {movie.status}
      </p>

      <p>
        <strong>Vote Average:</strong>{" "}
        {movie.vote_average}/10
      </p>

      <p>
        <strong>Vote Count:</strong>{" "}
        {movie.vote_count}
      </p>

      <p>
        <strong>ID:</strong>{" "}
        {movie.id}
      </p>
    </div>
  );
}

export default MovieDetails;