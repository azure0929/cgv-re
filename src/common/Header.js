import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faMagnifyingGlass,
  faTicket,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import logo from "@/assets/logo.png";
import { movieData } from "@/data/MovieData";
import MovieArtwork from "@/components/MovieArtwork";
import AuthDialog from "@/components/AuthDialog";
import Dialog from "@/common/Dialog";
import { useAuth } from "@/context/AuthContext";
import "@/scss/Header.scss";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authMode, setAuthMode] = useState("");
  const [query, setQuery] = useState("");
  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const searchResults = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    if (!searchTerm) return movieData.slice(0, 3);
    return movieData.filter((movie) =>
      `${movie.title} ${movie.titleEn} ${movie.genre}`
        .toLowerCase()
        .includes(searchTerm)
    );
  }, [query]);

  const openBooking = () => {
    setMenuOpen(false);
    navigate("/making");
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  const selectMovie = (movieId) => {
    closeSearch();
    navigate(`/making?movie=${encodeURIComponent(movieId)}`);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link aria-label="CGV 홈" className="brand-lockup" to="/">
            <img alt="" src={logo} />
            <span>culture<span>plex</span></span>
          </Link>
          <button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
          </button>
          <nav
            aria-label="주요 메뉴"
            className={`primary-navigation ${menuOpen ? "open" : ""}`}
            id="primary-navigation"
          >
            <Link onClick={() => setMenuOpen(false)} to="/#movie-chart">
              영화
            </Link>
            <Link onClick={() => setMenuOpen(false)} to="/making">
              예매
            </Link>
            <Link onClick={() => setMenuOpen(false)} to="/#theaters">
              극장
            </Link>
            <Link onClick={() => setMenuOpen(false)} to="/#events">
              이벤트
            </Link>
            <Link onClick={() => setMenuOpen(false)} to="/#store">
              스토어
            </Link>
          </nav>
          <div className="header-actions">
            <button
              aria-label="영화 검색"
              className="header-icon-button"
              onClick={() => setSearchOpen(true)}
              type="button"
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </button>
            {user ? (
              <div className="header-user">
                <span>{user.name}님</span>
                <button className="header-login" onClick={logout} type="button">
                  로그아웃
                </button>
              </div>
            ) : (
              <>
                <button
                  className="header-login"
                  onClick={() => setAuthMode("login")}
                  type="button"
                >
                  로그인
                </button>
                <button
                  className="header-signup"
                  onClick={() => setAuthMode("signup")}
                  type="button"
                >
                  회원가입
                </button>
              </>
            )}
            <button
              aria-label="빠른 예매"
              className="header-booking"
              onClick={openBooking}
              type="button"
            >
              <FontAwesomeIcon icon={faTicket} />
              <span>빠른 예매</span>
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <Dialog
          className="search-dialog"
          initialFocusRef={searchInputRef}
          onClose={closeSearch}
          title="어떤 영화가 궁금하세요?"
        >
          <label className="search-field">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <input
              autoFocus
              onChange={(event) => setQuery(event.target.value)}
              placeholder="영화 제목이나 장르를 검색해 보세요"
              ref={searchInputRef}
              type="search"
              value={query}
            />
          </label>
          <p className="search-caption">
            {query ? "검색 결과" : "지금 둘러보기"}
            <span>포트폴리오용 영화 샘플</span>
          </p>
          <ul className="search-results">
            {searchResults.map((movie) => (
              <li key={movie.id}>
                <button onClick={() => selectMovie(movie.id)} type="button">
                  <MovieArtwork className="search-artwork" movie={movie} />
                  <span>
                    <strong>{movie.title}</strong>
                    <small>{movie.genre} · 예매 여정 보기</small>
                  </span>
                  <span aria-hidden="true" className="search-arrow">↗</span>
                </button>
              </li>
            ))}
            {!searchResults.length && (
              <li className="search-empty">
                일치하는 영화가 없습니다. 다른 키워드로 검색해 보세요.
              </li>
            )}
          </ul>
        </Dialog>
      )}
      {authMode && (
        <AuthDialog mode={authMode} onClose={() => setAuthMode("")} />
      )}
    </>
  );
}

export default Header;
