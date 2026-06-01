import React, { useEffect, useState } from "react";
import "./App.css";

import MovieList from "./MovieList";
import MovieDetails from "./MovieDetails";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.data);
      });
  }, []);

  const loadMovie = async (id) => {
    const response = await fetch(`/api/movies/${id}`);
    const movie = await response.json();

    setSelectedMovie(movie);
  };

  if (selectedMovie) {
    return (
      <MovieDetails
        movie={selectedMovie}
        onBack={() => setSelectedMovie(null)}
      />
    );
  }

  return (
    <div className="App">
      <h1>Movies</h1>

      <MovieList
        movies={movies}
        onSelect={loadMovie}
      />
    </div>
  );
}

export default App;