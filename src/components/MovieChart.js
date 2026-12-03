import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faArrowRight,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import { chartData } from "@/data/ChartData";
import { catalogUpdatedAt } from "@/data/MovieData";
import MovieArtwork from "@/components/MovieArtwork";
import TrailerModal from "@/common/TrailerModal";
import AuthRequiredDialog from "@/components/AuthRequiredDialog";
import { useAuth } from "@/context/AuthContext";
import "@/scss/MovieChart.scss";

const genres = ["전체", ...new Set(chartData.map((movie) => movie.genre))];
const FAVORITES_KEY = "cgv-portfolio-favorites";

function getSavedFavorites() {
  const saved = window.localStorage.getItem(FAVORITES_KEY);
  if (!saved) return [];

  const favorites = JSON.parse(saved);
  if (!Array.isArray(favorites) || favorites.some((id) => typeof id !== "string")) {
    throw new Error("저장된 찜 목록을 읽을 수 없습니다.");
  }
  return favorites;
}

function MovieChart() {
  const [activeGenre, setActiveGenre] = useState("전체");
  const [favorites, setFavorites] = useState(getSavedFavorites);
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedTrailer, setSelectedTrailer] = useState(null);
  const [authRequired, setAuthRequired] = useState(false);
  const { user, awardPoints } = useAuth();

  const filteredMovies = useMemo(
    () =>
      chartData.filter((movie) => {
        const genreMatches =
          activeGenre === "전체" || movie.genre === activeGenre;
        const favoriteMatches =
          !showFavorites || favorites.includes(String(movie.id));
        return genreMatches && favoriteMatches;
      }),
    [activeGenre, favorites, showFavorites]
  );

  const toggleFavorite = (movieId) => {
    if (!user) {
      setAuthRequired(true);
      return;
    }
    const alreadyFavorite = favorites.includes(movieId);
    if (!alreadyFavorite) {
      awardPoints(`movie-favorite:${movieId}`, 5);
    }
    const nextFavorites = alreadyFavorite
      ? favorites.filter((id) => id !== movieId)
      : [...favorites, movieId];
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextFavorites));
    setFavorites(nextFavorites);
  };

  return (
    <>
    <section aria-labelledby="movie-chart-title" className="moviechart" id="movie-chart">
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CGV MOVIE CHART</span>
            <h2 id="movie-chart-title">지금, 극장에서 만날 영화</h2>
          </div>
          <p className="section-aside">공식 정보 스냅샷 · {catalogUpdatedAt}</p>
        </div>
        <div className="movie-toolbar">
          <div aria-label="장르 필터" className="genre-filter">
            {genres.map((genre) => (
              <button
                aria-pressed={activeGenre === genre}
                className={activeGenre === genre ? "active" : ""}
                key={genre}
                onClick={() => setActiveGenre(genre)}
                type="button"
              >
                {genre}
              </button>
            ))}
          </div>
          <button
            aria-pressed={showFavorites}
            className={`favorite-filter ${showFavorites ? "active" : ""}`}
            onClick={() => {
              if (!user) {
                setAuthRequired(true);
                return;
              }
              setShowFavorites((current) => !current);
            }}
            type="button"
          >
            <FontAwesomeIcon icon={faHeart} />
            내가 찜한 영화
            <small>+5P</small>
            {favorites.length > 0 && <span>{favorites.length}</span>}
          </button>
        </div>
        <div aria-live="polite" className="movie-count">
          <span>{filteredMovies.length}편</span>
          <span>예매율은 {catalogUpdatedAt} CGV 메인 기준 · 실시간 정보는 공식 사이트 확인</span>
        </div>
        {filteredMovies.length ? (
          <div className="movie-grid">
            {filteredMovies.map((movie) => {
              const movieId = String(movie.id);
              const isFavorite = favorites.includes(movieId);
              return (
                <article className="movie-card" key={movie.id}>
                  <div className="movie-card-poster">
                    <MovieArtwork
                      className="movie-card-poster-art"
                      movie={movie}
                    />
                    <span className="movie-card-rank">
                      CGV CHART
                      <strong>{movie.ticketRate || "—"}</strong>
                    </span>
                    <button
                      aria-label={`${movie.title} ${isFavorite ? "찜 취소" : "찜하기"}`}
                      aria-pressed={isFavorite}
                      className={`movie-favorite ${isFavorite ? "active" : ""}`}
                      onClick={() => toggleFavorite(movieId)}
                      type="button"
                    >
                      <FontAwesomeIcon icon={faHeart} />
                    </button>
                    {movie.trailerUrl || movie.youtubeId ? (
                      <button
                        aria-label={`${movie.title} 예고편 재생`}
                        className="poster-play"
                        onClick={() => setSelectedTrailer(movie)}
                        type="button"
                      >
                        <FontAwesomeIcon icon={faPlay} />
                      </button>
                    ) : (
                      <a
                        aria-label={`${movie.title} YouTube 예고편 검색`}
                        className="poster-play"
                        href={movie.youtubeSearchUrl || movie.sourceUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <FontAwesomeIcon icon={faArrowRight} />
                      </a>
                    )}
                  </div>
                  <div className="movie-card-info">
                    <div className="movie-card-title">
                      <div>
                        <span className="movie-genre">{movie.genre}</span>
                        <h3>{movie.title}</h3>
                      </div>
                      <span className="movie-rating-label">CGV DATA</span>
                    </div>
                    <div className="movie-card-actions">
                      <a
                        className="movie-detail-button"
                        href={movie.sourceUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        CGV 확인
                      </a>
                      <Link
                        className="movie-book-button"
                        to={`/making?movie=${encodeURIComponent(movie.id)}`}
                      >
                        예매 여정 <FontAwesomeIcon icon={faArrowRight} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-favorites">
            <FontAwesomeIcon icon={faHeart} />
            <strong>아직 찜한 영화가 없어요.</strong>
            <span>마음에 드는 영화의 하트를 눌러 저장해 보세요.</span>
            <button
              className="secondary-button"
              onClick={() => setShowFavorites(false)}
              type="button"
            >
              영화 둘러보기
            </button>
          </div>
        )}
      </div>
      {selectedTrailer && (
        <TrailerModal
          onClose={() => setSelectedTrailer(null)}
          poster={selectedTrailer.posterUrl}
          source={selectedTrailer.trailerUrl}
          sourceLabel={
            selectedTrailer.trailerSourceLabel || "CGV 공식 영화 페이지"
          }
          sourceUrl={
            selectedTrailer.trailerSourceUrl || selectedTrailer.sourceUrl
          }
          title={selectedTrailer.title}
          youtubeSearchUrl={selectedTrailer.youtubeSearchUrl}
          videoId={selectedTrailer.youtubeId}
        />
      )}
    </section>
    {authRequired && (
      <AuthRequiredDialog
        message="영화 찜과 포인트 적립은 로그인 후 이용할 수 있어요."
        onClose={() => setAuthRequired(false)}
        onAuthenticated={() => setAuthRequired(false)}
      />
    )}
    </>
  );
}

export default MovieChart;
