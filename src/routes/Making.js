import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faCheck,
  faTicket,
} from "@fortawesome/free-solid-svg-icons";
import Header from "@/common/Header";
import AuthRequiredDialog from "@/components/AuthRequiredDialog";
import { movieData } from "@/data/MovieData";
import MovieArtwork from "@/components/MovieArtwork";
import { useAuth } from "@/context/AuthContext";
import { theaterData } from "@/data/ExperienceData";
import "@/scss/Making.scss";

const bookingMovies = movieData;
const regions = {
  서울: ["용산아이파크몰", "영등포", "왕십리", "강남"],
  경기: ["수원", "판교", "일산"],
  부산: ["서면", "센텀시티"],
};
const dates = Array.from({ length: 7 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() + index);
  return {
    key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`,
    day: date.toLocaleDateString("ko-KR", { weekday: "short" }),
    label: `${date.getMonth() + 1}.${String(date.getDate()).padStart(2, "0")}`,
    today: index === 0,
  };
});
const showtimes = [
  { time: "10:20", screen: "1관", seats: 42, format: "2D" },
  { time: "12:50", screen: "3관", seats: 28, format: "2D" },
  { time: "15:30", screen: "IMAX관", seats: 16, format: "IMAX" },
  { time: "18:10", screen: "2관", seats: 31, format: "2D" },
  { time: "20:45", screen: "4관", seats: 19, format: "2D" },
];
const showtimesForFormat = (format) =>
  showtimes.map((showtime) => ({
    ...showtime,
    format: format === "2D" ? showtime.format : format,
  }));
const seatRows = ["A", "B", "C", "D", "E", "F", "G"];
const seatNumbers = Array.from({ length: 10 }, (_, index) => index + 1);
const unavailableSeats = new Set(["A1", "A2", "B5", "C8", "D4", "E9", "F2", "G7"]);
const stepLabels = ["영화", "극장", "날짜·시간", "좌석", "결제 전 확인"];
const seatPrice = 15000;

function Making() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const initialMovie =
    bookingMovies.find(
      (movie) =>
        movie.id === searchParams.get("movie") ||
        movie.title === searchParams.get("title")
    ) || bookingMovies[0];
  const initialMovieId = initialMovie.id;
  const initialTheater = theaterData.find(
    (theater) => theater.id === searchParams.get("theater")
  );
  const [step, setStep] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(initialMovie);
  const [region, setRegion] = useState("서울");
  const [branch, setBranch] = useState("용산아이파크몰");
  const [format, setFormat] = useState(initialTheater?.name || "2D");
  const [selectedDate, setSelectedDate] = useState(dates[0].key);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setSelectedMovie(
      bookingMovies.find((movie) => movie.id === initialMovieId) ||
        bookingMovies[0]
    );
    setSelectedShowtime(null);
    setSelectedSeats([]);
    setStep(0);
    setConfirmed(false);
  }, [initialMovieId]);

  const estimate = selectedSeats.length * seatPrice;
  const currentDate = dates.find((date) => date.key === selectedDate);
  const canContinue = [
    Boolean(selectedMovie),
    Boolean(branch),
    Boolean(selectedDate && selectedShowtime),
    selectedSeats.length > 0,
    true,
  ][step];

  const availableShowtimes = useMemo(
    () => showtimesForFormat(format),
    [format]
  );
  const summaryTheater = useMemo(
    () => `CGV ${branch}${format !== "2D" ? ` · ${format}` : ""}`,
    [branch, format]
  );

  if (!user) {
    return (
      <>
        <Header />
        <AuthRequiredDialog
          message="예매 여정과 좌석 선택은 로그인 후 이용할 수 있어요."
          onClose={() => navigate("/", { replace: true })}
        />
      </>
    );
  }

  const handleSeatToggle = (seat) => {
    if (unavailableSeats.has(seat)) return;
    setSelectedSeats((current) => {
      if (current.includes(seat)) {
        return current.filter((item) => item !== seat);
      }
      if (current.length >= 8) return current;
      return [...current, seat];
    });
  };

  const selectMovie = (movie) => {
    setSelectedMovie(movie);
    setSelectedShowtime(null);
    setSelectedSeats([]);
  };

  const goNext = () => {
    if (step < stepLabels.length - 1) setStep((current) => current + 1);
  };

  const goBack = () => {
    if (confirmed) {
      setConfirmed(false);
      return;
    }
    if (step > 0) setStep((current) => current - 1);
  };

  const resetBooking = () => {
    setStep(0);
    setSelectedMovie(bookingMovies[0]);
    setRegion("서울");
    setBranch("용산아이파크몰");
    setFormat("2D");
    setSelectedDate(dates[0].key);
    setSelectedShowtime(null);
    setSelectedSeats([]);
    setConfirmed(false);
  };

  return (
    <>
      <Header />
      <section aria-labelledby="booking-title" className="booking-page">
        <div className="booking-shell">
          <div className="booking-heading">
            <Link aria-label="메인으로 돌아가기" className="booking-back" to="/">
              <FontAwesomeIcon icon={faArrowLeft} />
              <span>메인</span>
            </Link>
            <span className="booking-demo-label">
              <FontAwesomeIcon icon={faTicket} />
              PORTFOLIO BOOKING DEMO
            </span>
            <h1 id="booking-title">나만의 영화 시간을 골라보세요.</h1>
            <p>
              영화 선택부터 좌석 확인까지, 결제 직전의 여정을 체험할 수 있어요.
            </p>
          </div>

          <ol aria-label="예매 진행 단계" className="booking-steps">
            {stepLabels.map((label, index) => (
              <li
                aria-current={step === index ? "step" : undefined}
                className={`${index < step ? "complete" : ""} ${step === index ? "current" : ""}`}
                key={label}
              >
                <span>{index < step ? <FontAwesomeIcon icon={faCheck} /> : `0${index + 1}`}</span>
                <strong>{label}</strong>
              </li>
            ))}
          </ol>

          <div className="booking-layout">
            <div className="booking-content">
              {step === 0 && (
                <section aria-labelledby="select-movie-title" className="booking-panel">
                  <div className="booking-panel-heading">
                    <div>
                      <span className="booking-step-overline">STEP 01</span>
                      <h2 id="select-movie-title">어떤 영화를 볼까요?</h2>
                    </div>
                    <span className="booking-panel-count">{bookingMovies.length}편</span>
                  </div>
                  <div className="booking-movie-grid">
                    {bookingMovies.map((movie) => (
                      <button
                        aria-pressed={selectedMovie.id === movie.id}
                        className={`booking-movie-choice ${selectedMovie.id === movie.id ? "selected" : ""}`}
                        key={movie.id}
                        onClick={() => selectMovie(movie)}
                        type="button"
                      >
                        <span className="booking-movie-poster">
                          <MovieArtwork
                            className="booking-movie-artwork"
                            movie={movie}
                          />
                          {selectedMovie.id === movie.id && (
                            <span className="selected-check">
                              <FontAwesomeIcon icon={faCheck} />
                            </span>
                          )}
                        </span>
                        <strong>{movie.title}</strong>
                        <small>{movie.genre} · {movie.runtime}</small>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {step === 1 && (
                <section aria-labelledby="select-theater-title" className="booking-panel">
                  <div className="booking-panel-heading">
                    <div>
                      <span className="booking-step-overline">STEP 02</span>
                      <h2 id="select-theater-title">어느 극장이 편하세요?</h2>
                    </div>
                  </div>
                  <div aria-label="지역 선택" className="booking-choice-row">
                    {Object.keys(regions).map((regionName) => (
                      <button
                        aria-pressed={region === regionName}
                        className={region === regionName ? "selected" : ""}
                        key={regionName}
                        onClick={() => {
                          setRegion(regionName);
                          setBranch(regions[regionName][0]);
                          setSelectedShowtime(null);
                          setSelectedSeats([]);
                        }}
                        type="button"
                      >
                        {regionName}
                      </button>
                    ))}
                  </div>
                  <h3 className="booking-subtitle">극장</h3>
                  <div className="branch-grid">
                    {regions[region].map((branchName) => (
                      <button
                        aria-pressed={branch === branchName}
                        className={`branch-choice ${branch === branchName ? "selected" : ""}`}
                        key={branchName}
                        onClick={() => {
                          setBranch(branchName);
                          setSelectedShowtime(null);
                          setSelectedSeats([]);
                        }}
                        type="button"
                      >
                        <span>CGV {branchName}</span>
                        <small>상영 시간표 데모</small>
                      </button>
                    ))}
                  </div>
                  <h3 className="booking-subtitle">상영 포맷</h3>
                  <div aria-label="상영 포맷 선택" className="booking-choice-row format-options">
                    {["2D", ...theaterData.map((theater) => theater.name)].map(
                      (formatName) => (
                        <button
                          aria-pressed={format === formatName}
                          className={format === formatName ? "selected" : ""}
                          key={formatName}
                          onClick={() => {
                            setFormat(formatName);
                            setSelectedShowtime(null);
                            setSelectedSeats([]);
                          }}
                          type="button"
                        >
                          {formatName}
                        </button>
                      )
                    )}
                  </div>
                </section>
              )}

              {step === 2 && (
                <section aria-labelledby="select-time-title" className="booking-panel">
                  <div className="booking-panel-heading">
                    <div>
                      <span className="booking-step-overline">STEP 03</span>
                      <h2 id="select-time-title">좋아하는 시간을 선택해요.</h2>
                    </div>
                  </div>
                  <div aria-label="날짜 선택" className="date-picker">
                    {dates.map((date) => (
                      <button
                        aria-pressed={selectedDate === date.key}
                        className={selectedDate === date.key ? "selected" : ""}
                        key={date.key}
                        onClick={() => {
                          setSelectedDate(date.key);
                          setSelectedShowtime(null);
                          setSelectedSeats([]);
                        }}
                        type="button"
                      >
                        <small>{date.today ? "오늘" : date.day}</small>
                        <strong>{date.label}</strong>
                      </button>
                    ))}
                  </div>
                  <h3 className="booking-subtitle">
                    {summaryTheater} <span>· {currentDate?.label}</span>
                  </h3>
                  <div aria-label="상영 시간 선택" className="showtime-grid">
                    {availableShowtimes.map((showtime) => (
                        <button
                          aria-pressed={selectedShowtime?.time === showtime.time}
                          className={`showtime-choice ${selectedShowtime?.time === showtime.time ? "selected" : ""}`}
                          key={showtime.time}
                          onClick={() => {
                            setSelectedShowtime(showtime);
                            setSelectedSeats([]);
                          }}
                          type="button"
                        >
                          <strong>{showtime.time}</strong>
                          <span>{showtime.screen} · {showtime.format}</span>
                          <small>잔여 {showtime.seats}석</small>
                        </button>
                      ))}
                  </div>
                </section>
              )}

              {step === 3 && (
                <section aria-labelledby="select-seat-title" className="booking-panel">
                  <div className="booking-panel-heading">
                    <div>
                      <span className="booking-step-overline">STEP 04</span>
                      <h2 id="select-seat-title">편한 자리를 골라주세요.</h2>
                    </div>
                    <span className="seat-count">
                      {selectedSeats.length}<span> / 8석</span>
                    </span>
                  </div>
                  <div aria-hidden="true" className="screen-indicator">
                    <span>SCREEN</span>
                  </div>
                  <div aria-label="좌석 선택" className="seat-map">
                    {seatRows.map((row) => (
                      <div className="seat-row" key={row}>
                        <span className="seat-row-label">{row}</span>
                        {seatNumbers.map((number) => {
                          const seatId = `${row}${number}`;
                          const isUnavailable = unavailableSeats.has(seatId);
                          const isSelected = selectedSeats.includes(seatId);
                          return (
                            <button
                              aria-label={`${row}열 ${number}번 좌석 ${isUnavailable ? "선택 불가" : isSelected ? "선택됨" : "선택 가능"}`}
                              aria-pressed={isSelected}
                              className={`seat ${isUnavailable ? "unavailable" : ""} ${isSelected ? "selected" : ""} ${number === 5 ? "aisle-gap" : ""}`}
                              disabled={isUnavailable}
                              key={seatId}
                              onClick={() => handleSeatToggle(seatId)}
                              type="button"
                            >
                              {number}
                            </button>
                          );
                        })}
                        <span className="seat-row-label">{row}</span>
                      </div>
                    ))}
                  </div>
                  <div aria-label="좌석 상태 안내" className="seat-legend">
                    <span><i className="legend-available" /> 선택 가능</span>
                    <span><i className="legend-selected" /> 선택 좌석</span>
                    <span><i className="legend-unavailable" /> 선택 불가</span>
                  </div>
                  <p aria-live="polite" className="seat-help">
                    최대 8석까지 선택할 수 있어요. 좌석은 데모 상태이며 실제로 선점되지 않습니다.
                  </p>
                </section>
              )}

              {step === 4 && (
                <section aria-labelledby="review-title" className="booking-panel review-panel">
                  <div className="booking-panel-heading">
                    <div>
                      <span className="booking-step-overline">STEP 05</span>
                      <h2 id="review-title">선택한 내용을 확인해요.</h2>
                    </div>
                  </div>
                  {confirmed ? (
                    <div aria-live="polite" className="booking-complete">
                      <span className="booking-complete-icon">
                        <FontAwesomeIcon icon={faCheck} />
                      </span>
                      <span className="booking-step-overline">DEMO COMPLETE</span>
                      <h3>결제 전 단계까지 체험했어요.</h3>
                      <p>
                        실제 예매나 좌석 선점, 결제는 이루어지지 않았습니다.
                        여기서 포트폴리오 데모가 종료됩니다.
                      </p>
                      <div className="booking-complete-actions">
                        <button className="secondary-button" onClick={goBack} type="button">
                          선택 수정하기
                        </button>
                        <button className="primary-button" onClick={resetBooking} type="button">
                          처음부터 다시
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="review-movie">
                        <MovieArtwork
                          className="review-movie-artwork"
                          movie={selectedMovie}
                        />
                        <span>
                          <strong>{selectedMovie.title}</strong>
                          <small>{selectedMovie.genre} · {selectedMovie.runtime}</small>
                        </span>
                      </div>
                      <dl className="review-details">
                        <div><dt>극장</dt><dd>{summaryTheater}</dd></div>
                        <div><dt>날짜</dt><dd>{currentDate?.key} ({currentDate?.day})</dd></div>
                        <div><dt>시간</dt><dd>{selectedShowtime?.time} · {selectedShowtime?.screen}</dd></div>
                        <div><dt>좌석</dt><dd>{[...selectedSeats].sort().join(", ")}</dd></div>
                        <div><dt>인원</dt><dd>{selectedSeats.length}명</dd></div>
                        <div><dt>예상 금액</dt><dd>{estimate.toLocaleString("ko-KR")}원</dd></div>
                      </dl>
                      <p className="prepayment-note">
                        아래 확인을 누르면 결제 시스템에 연결하지 않고 데모가 종료됩니다.
                        선택 정보는 실제로 저장되거나 좌석을 점유하지 않습니다.
                      </p>
                      <div className="review-actions">
                        <button
                          className="secondary-button"
                          onClick={() => setStep(3)}
                          type="button"
                        >
                          좌석 수정
                        </button>
                        <button
                          className="primary-button"
                          onClick={() => setConfirmed(true)}
                          type="button"
                        >
                          결제 전 단계 확인
                          <FontAwesomeIcon icon={faArrowRight} />
                        </button>
                      </div>
                    </>
                  )}
                </section>
              )}

              {!confirmed && (
                <div className="booking-navigation">
                  <button
                    className="secondary-button"
                    disabled={step === 0}
                    onClick={() => setStep((current) => Math.max(0, current - 1))}
                    type="button"
                  >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    이전
                  </button>
                  {step < 4 && (
                    <button
                      className="primary-button"
                      disabled={!canContinue}
                      onClick={goNext}
                      type="button"
                    >
                      {step === 3 ? "선택 정보 확인" : "다음"}
                      <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                  )}
                </div>
              )}
            </div>

            <aside aria-label="현재 선택 정보" className="booking-summary">
              <span className="booking-summary-title">MY MOVIE PLAN</span>
              <h2>나의 관람 정보</h2>
              <div className="summary-movie">
                <MovieArtwork
                  className="summary-movie-artwork"
                  movie={selectedMovie}
                />
                <div>
                  <strong>{selectedMovie.title}</strong>
                  <span>{selectedMovie.genre}</span>
                </div>
              </div>
              <dl className="summary-list">
                <div><dt>극장</dt><dd>{branch ? `CGV ${branch}` : "선택해 주세요"}</dd></div>
                <div><dt>포맷</dt><dd>{format}</dd></div>
                <div><dt>일시</dt><dd>{selectedShowtime ? `${currentDate?.label} ${selectedShowtime.time}` : "선택해 주세요"}</dd></div>
                <div><dt>좌석</dt><dd>                {selectedSeats.length ? [...selectedSeats].sort().join(", ") : "선택해 주세요"}</dd></div>
              </dl>
              <div className="summary-price">
                <span>예상 금액 <small>(데모)</small></span>
                <strong>{estimate.toLocaleString("ko-KR")}원</strong>
              </div>
              <p className="summary-disclaimer">
                실제 상영관·시간표·가격과 다르며 결제되지 않습니다.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default Making;
