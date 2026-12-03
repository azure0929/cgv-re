import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faPlay } from "@fortawesome/free-solid-svg-icons";
import { movieData } from "@/data/MovieData";
import MovieArtwork from "@/components/MovieArtwork";
import TrailerModal from "@/common/TrailerModal";
import "@/scss/Intro.scss";

const doomsday = movieData.find((movie) => movie.id === "avengers-doomsday");
const officialRelease = new Date(`${doomsday.releaseDate}T00:00:00+09:00`);

function Intro() {
  const [now, setNow] = useState(() => Date.now());
  const [trailerOpen, setTrailerOpen] = useState(false);
  const remainingDays = Math.max(
    0,
    Math.ceil((officialRelease.getTime() - now) / 86400000)
  );
  const hasReleased = now >= officialRelease.getTime();

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section aria-labelledby="hero-title" className="intro-hero">
      <div className="intro-hero-backdrop" />
      <div className="intro-hero-grid section-shell">
        <div className="intro-hero-copy">
          <span className="intro-hero-eyebrow">
            CGV FEATURE · MARVEL STUDIOS
          </span>
          <p className="intro-hero-release">
            <span />
            {hasReleased ? "GLOBAL RELEASE DATE" : "COUNTDOWN TO DOOMSDAY"}
          </p>
          <h1 id="hero-title">
            어벤져스
            <br />
            <span>둠스데이</span>
          </h1>
          <p className="intro-hero-title-en">{doomsday.titleEn}</p>
          <p className="intro-hero-summary">
            공식 파이널 트레일러를 먼저 만나고,
            <br className="desktop-break" /> 개봉을 기다리는 인터랙티브 시네마 경험.
          </p>
          <div className="intro-hero-countdown" aria-live="polite">
            <strong>{hasReleased ? "D-DAY" : `D-${remainingDays}`}</strong>
            <span>
              <b>2026.12.18</b>
              <small>마블 공식 발표 기준 · 한국 상영 일정은 CGV에서 확인</small>
            </span>
          </div>
          <div className="intro-hero-actions">
            <button
              className="primary-button"
              onClick={() => setTrailerOpen(true)}
              type="button"
            >
              <FontAwesomeIcon icon={faPlay} />
              공식 예고편 보기
            </button>
            <Link
              className="intro-hero-booking"
              to={`/making?movie=${encodeURIComponent(doomsday.id)}`}
            >
              예매 여정 체험 <FontAwesomeIcon icon={faArrowRight} />
            </Link>
            <Link
              className="intro-hero-booking intro-hero-mission-link"
              to="/#doomsday-challenge"
            >
              포인트 미션 <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
          <p className="intro-hero-disclaimer">
            포트폴리오 체험용 화면 · 실제 예매·결제 기능이 아닙니다.
          </p>
          <a
            className="intro-hero-source"
            href={doomsday.officialUrl}
            rel="noreferrer"
            target="_blank"
          >
            Marvel Entertainment 공식 안내
          </a>
        </div>
        <div className="intro-hero-art" aria-label="영화 콘셉트 그래픽">
          <span className="intro-hero-orbit intro-hero-orbit-one" />
          <span className="intro-hero-orbit intro-hero-orbit-two" />
          <MovieArtwork
            className="intro-hero-poster"
            loading="eager"
            movie={doomsday}
          />
          <span className="intro-hero-edition">ONE NIGHT · ONE SCREEN</span>
        </div>
      </div>
      {trailerOpen && (
        <TrailerModal
          onClose={() => setTrailerOpen(false)}
          poster={doomsday.posterUrl}
          sourceUrl={doomsday.trailerSourceUrl}
          sourceLabel={doomsday.trailerSourceLabel}
          title={doomsday.title}
          videoId={doomsday.youtubeId}
        />
      )}
    </section>
  );
}

export default Intro;
