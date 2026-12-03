import "@/scss/MovieArtwork.scss";

function MovieArtwork({ movie, className = "", loading = "lazy" }) {
  return (
    <div
      aria-hidden="true"
      className={`movie-artwork movie-artwork--${movie.artwork} ${
        movie.posterUrl ? "movie-artwork--has-poster" : ""
      } ${className}`}
    >
      {movie.posterUrl ? (
        <img
          alt=""
          className="movie-artwork-image"
          loading={loading}
          referrerPolicy="no-referrer"
          src={movie.posterUrl}
        />
      ) : (
        <>
          <span className="movie-artwork-orbit" />
          <span className="movie-artwork-kicker">{movie.label}</span>
          <strong>{movie.titleEn || movie.title}</strong>
          <span className="movie-artwork-date">
            {movie.releaseDate
              ? movie.releaseDate.replace(/-/g, ".")
              : "CGV · 2026.12.03"}
          </span>
        </>
      )}
    </div>
  );
}

export default MovieArtwork;
