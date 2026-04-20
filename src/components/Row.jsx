import { useEffect, useState } from "react";
import axios from "../services/api";
import "../styles/Row.css";
import movieTrailer from "movie-trailer";

import MovieModal from "./MovieModal";

function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  useEffect(() => {
    async function fetchData() {
      try {
        const request = await axios.get(fetchUrl);
        setMovies(request.data.results);
      } catch (error) {
        console.error("API error:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [fetchUrl]);

  const handleClick = (movie) => {
  setSelectedMovie(movie);
    movieTrailer(movie?.title || movie?.name || "")
      .then((url) => {
        const params = new URLSearchParams(new URL(url).search);
        setTrailerUrl(params.get("v"));
      })
      .catch(() => setTrailerUrl(null));
  };

  return (
    <div className="row">
      <h2>{title}</h2>

      {loading && <p>Loading...</p>}

      <div className="row_posters">
        {movies
          .filter((movie) => movie.poster_path)
          .map((movie) => (
            <img
              key={movie.id}
              className="row_poster"
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              alt={movie.title}
              onClick={() => handleClick(movie)}
            />
          ))}
      </div>

      
      <MovieModal
  movie={selectedMovie}
  onClose={() => setSelectedMovie(null)}
/>
    </div>
  );
}


export default Row;