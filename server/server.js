const express = require("express");
const path = require("path");

const app = express();

// Load movie data
const movies = require("./movies_metadata.json");

// Health check
app.get("/api/ping", (req, res) => {
  console.log("GET /api/ping");
  res.send("pong!");
});

// Get all movies (List Page)
app.get("/api/movies", (req, res) => {
  console.log("GET /api/movies");

  const movieList = movies.map((movie) => ({
    id: movie.id,
    title: movie.title,
    tagline: movie.tagline,
    vote_average: movie.vote_average,
  }));

  res.json({
    data: movieList,
  });
});

// Get single movie by ID (Details Page)
app.get("/api/movies/:id", (req, res) => {
  console.log(`GET /api/movies/${req.params.id}`);

  const movie = movies.find(
    (movie) => String(movie.id) === req.params.id
  );

  if (!movie) {
    return res.status(404).json({
      message: "Movie not found",
    });
  }

  res.json(movie);
});

// Production mode
let port;

if (process.env.NODE_ENV === "production") {
  port = process.env.PORT || 3000;

  app.use(express.static(path.join(__dirname, "../build")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../build", "index.html"));
  });
} else {
  port = 3001;

  console.log("Development mode");
}

// Start server
const listener = app.listen(port, () => {
  console.log(
    `Express server is running on port ${listener.address().port}`
  );
});