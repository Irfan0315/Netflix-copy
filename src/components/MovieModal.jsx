import { useEffect, useState } from "react";
import YouTube from "react-youtube";
import movieTrailer from "movie-trailer";
import "../styles/MovieModal.css";

function MovieModal({ movie, onClose }) {
  const [trailerKey, setTrailerKey] = useState(null);

  useEffect(() => {
    if (!movie) return;

    movieTrailer(movie?.title || movie?.name || "")
      .then((url) => {
        const params = new URLSearchParams(new URL(url).search);
        setTrailerKey(params.get("v"));
      })
      .catch(() => setTrailerKey(null));
  }, [movie]);

  if (!movie) return null;

  const opts = {
    height: "400",
    width: "100%",
    playerVars: { autoplay: 1 },
  };

  return (
    <div className="expand_overlay" onClick={onClose}>
      <div
        className="expand_card"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="expand_close" onClick={onClose}>
          ✖
        </button>

        <div
          className="expand_backdrop"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
          }}
        >
          <div className="expand_gradient" />

          <div className="expand_header_content">
            <h1>{movie.title || movie.name}</h1>
            <div className="expand_buttons">
              <button className="play_btn">▶ Play</button>
              <button className="list_btn">+ My List</button>
            </div>
          </div>
        </div>

        <div className="expand_body">
          <p className="expand_meta">
            ⭐ {movie.vote_average} | 📅{" "}
            {(movie.release_date || movie.first_air_date)?.split("-")[0]}
          </p>

          <p className="expand_overview">{movie.overview}</p>

          {trailerKey && (
            <div className="expand_trailer">
              <YouTube videoId={trailerKey} opts={opts} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieModal;