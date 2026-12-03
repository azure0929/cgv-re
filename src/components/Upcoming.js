import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBell,
  faCheck,
  faChevronUp,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import { movieData, catalogUpdatedAt } from "@/data/MovieData";
import MovieArtwork from "@/components/MovieArtwork";
import TrailerModal from "@/common/TrailerModal";
import "@/scss/Upcoming.scss";

const spotlightMovies = movieData.filter((movie) => movie.inSpotlight);

function Upcoming() {
  const [selectedId, setSelectedId] = useState(spotlightMovies[0].id);
  const [alerts, setAlerts] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const selectedMovie =
    spotlightMovies.find((movie) => movie.id === selectedId) ||
    spotlightMovies[0];
  const selectedAlert = alerts.includes(selectedMovie.id);

  const toggleAlert = (movieId) => {
    setAlerts((current) =>
      current.includes(movieId)
        ? current.filter((id) => id !== movieId)
        : [...current, movieId]
    );
  };

  return (
    <section
      aria-labelledby="upcoming-title"
      className="upcoming"
      id="upcoming"
    >
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">UP NEXT · {catalogUpdatedAt}</span>
            <h2 id="upcoming-title">기다리는 영화가 있다면</h2>
          </div>
          <span className="section-aside">공식 개봉 일정 기준 스냅샷</span>
        </div>
        <div className="upcoming-layout">
          <article
            className={`upcoming-feature ${detailsOpen ? "is-open" : ""}`}
          >
            <div className="upcoming-feature-image">
              <MovieArtwork
                className="upcoming-feature-artwork"
                movie={selectedMovie}
              />
              <span className="upcoming-feature-tag">{selectedMovie.label}</span>
              <div className="upcoming-feature-info" id="upcoming-details">
              <div className="upcoming-feature-title">
                <div>
                  <span>{selectedMovie.genre} · {selectedMovie.age}</span>
                  <h3>{selectedMovie.title}</h3>
                </div>
                <button
                  aria-label={
                    selectedAlert
                      ? `${selectedMovie.title} 알림 취소`
                      : `${selectedMovie.title} 알림 받기`
                  }
                  aria-pressed={selectedAlert}
                  className={`alert-button ${selectedAlert ? "active" : ""}`}
                  onClick={() => toggleAlert(selectedMovie.id)}
                  type="button"
                >
                  <FontAwesomeIcon icon={selectedAlert ? faCheck : faBell} />
                </button>
              </div>
              <p>{selectedMovie.synopsis}</p>
              <p className="upcoming-release-date">
                {selectedMovie.releaseDate
                  ? `개봉 예정 · ${selectedMovie.releaseDate.replace(/-/g, ".")}`
                  : "개봉 일정 · 공식 안내 확인"}
              </p>
              {selectedAlert && (
                <p className="alert-confirmation" role="status">
                  이 기기에서 알림을 설정했어요. 실제 알림은 전송되지 않습니다.
                </p>
              )}
              <div className="upcoming-actions">
                {selectedMovie.youtubeId || selectedMovie.trailerUrl ? (
                  <button
                    className="secondary-button"
                    onClick={() => setTrailer(selectedMovie)}
                    type="button"
                  >
                    <FontAwesomeIcon icon={faPlay} />
                    공식 예고편
                  </button>
                ) : (
                  <a
                    className="secondary-button"
                    href={selectedMovie.sourceUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    CGV 정보 확인
                  </a>
                )}
                <Link
                  className="primary-button"
                  to={`/making?movie=${encodeURIComponent(selectedMovie.id)}`}
                >
                  예매 여정 체험
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
                <button
                  aria-controls="upcoming-details"
                  aria-expanded={detailsOpen}
                  className="upcoming-reveal-button"
                  onClick={(event) => {
                    const nextOpen = !detailsOpen;
                    setDetailsOpen(nextOpen);
                    if (!nextOpen) event.currentTarget.blur();
                  }}
                  type="button"
                >
                  {detailsOpen
                    ? "상세 정보 닫기"
                    : "호버 또는 터치로 상세 정보 보기"}
                  <FontAwesomeIcon icon={faChevronUp} />
                </button>
              </div>
            </div>
          </article>
          <div aria-label="개봉 예정작 선택" className="upcoming-picker">
            <p className="upcoming-picker-label">개봉 예정 라인업</p>
            <div className="upcoming-picker-list">
              {spotlightMovies.map((movie) => (
                <button
                  aria-pressed={selectedMovie.id === movie.id}
                  className={`upcoming-choice ${
                    selectedMovie.id === movie.id ? "active" : ""
                  }`}
                  key={movie.id}
                  onClick={() => {
                    setSelectedId(movie.id);
                    setDetailsOpen(false);
                  }}
                  type="button"
                >
                  <MovieArtwork
                    className="upcoming-choice-artwork"
                    movie={movie}
                  />
                  <span>
                    <strong>{movie.title}</strong>
                    <small>
                      {movie.releaseDate
                        ? movie.releaseDate.replace(/-/g, ".")
                        : movie.genre}
                    </small>
                  </span>
                  <span aria-hidden="true" className="choice-arrow">↗</span>
                </button>
              ))}
            </div>
            <p className="upcoming-disclaimer">
              <span>AS OF {catalogUpdatedAt}</span>
              개봉·상영 정보는 변경될 수 있습니다. CGV에서 최신 내용을 확인하세요.
            </p>
          </div>
        </div>
      </div>
      {trailer && (
        <TrailerModal
          onClose={() => setTrailer(null)}
          poster={trailer.posterUrl}
          source={trailer.trailerUrl}
          sourceLabel={
            trailer.trailerSourceLabel || "CGV 공식 영화 페이지"
          }
          sourceUrl={
            trailer.trailerSourceUrl ||
            trailer.officialUrl ||
            trailer.sourceUrl
          }
          title={trailer.title}
          youtubeSearchUrl={trailer.youtubeSearchUrl}
          videoId={trailer.youtubeId}
        />
      )}
    </section>
  );
}

export default Upcoming;
