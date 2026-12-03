import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { theaterData } from "@/data/ExperienceData";
import "@/scss/Theater.scss";

const filters = ["전체", ...new Set(theaterData.map((item) => item.category))];

function Theater() {
  const [activeFilter, setActiveFilter] = useState("전체");
  const filteredTheaters = useMemo(
    () =>
      theaterData.filter(
        (theater) =>
          activeFilter === "전체" || theater.category === activeFilter
      ),
    [activeFilter]
  );

  return (
    <section
      aria-labelledby="theater-title"
      className="theater"
      id="theaters"
    >
      <div className="section-shell">
        <div className="section-heading theater-heading">
          <div>
            <span className="eyebrow">MORE THAN A MOVIE</span>
            <h2 id="theater-title">오늘은 어떤 방식으로 빠져볼까요?</h2>
          </div>
          <p>상영 포맷을 먼저 고르면 극장 선택이 쉬워져요.</p>
        </div>
        <div aria-label="상영관 유형 필터" className="theater-filters">
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={activeFilter === filter ? "active" : ""}
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="theater-grid">
          {filteredTheaters.map((theater, index) => (
            <article className="theater-card" key={theater.id}>
              <img
                alt=""
                loading={index < 3 ? "eager" : "lazy"}
                src={theater.image}
              />
              <div aria-hidden="true" className="theater-card-shade" />
              <div className="theater-card-content">
                <span className="theater-tag">{theater.tag}</span>
                <h3>{theater.name}</h3>
                <p>{theater.description}</p>
                <Link
                  aria-label={`${theater.name} 옵션으로 예매 시작`}
                  className="theater-card-link"
                  to={`/making?theater=${encodeURIComponent(theater.id)}`}
                >
                  옵션 선택
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="theater-note">
          상영 포맷과 이미지 구성은 포트폴리오 데모입니다. 실제 지점·시간표는
          연동되지 않습니다.
        </p>
      </div>
    </section>
  );
}

export default Theater;
