import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCalendarDays,
  faFilm,
  faHeart,
  faGift,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import Dialog from "@/common/Dialog";
import AuthRequiredDialog from "@/components/AuthRequiredDialog";
import { eventData, eventDataUpdatedAt } from "@/data/EventData";
import { useAuth } from "@/context/AuthContext";
import "@/scss/Event.scss";

const artworkIcons = {
  dune: faFilm,
  campaign: faHeart,
  concert: faStar,
  holiday: faGift,
};

const categories = [
  "전체",
  ...new Set(eventData.map((event) => event.category)),
];

const SAVED_EVENTS_KEY = "cgv-portfolio-saved-events";

function getSavedEvents() {
  const saved = window.localStorage.getItem(SAVED_EVENTS_KEY);
  if (!saved) return [];

  const eventIds = JSON.parse(saved);
  if (
    !Array.isArray(eventIds) ||
    eventIds.some((id) => typeof id !== "string")
  ) {
    throw new Error("저장된 이벤트 목록을 읽을 수 없습니다.");
  }
  return eventIds;
}

function EventArtwork({ event, className }) {
  return (
    <span
      aria-hidden="true"
      className={`event-artwork event-artwork--${event.artwork} ${className}`}
    >
      <FontAwesomeIcon
        className="event-artwork-icon"
        icon={artworkIcons[event.artwork]}
      />
      <span className="event-artwork-label">{event.tag}</span>
    </span>
  );
}

function Event() {
  const { user, awardPoints } = useAuth();
  const [activeCategory, setActiveCategory] = useState("전체");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [savedEvents, setSavedEvents] = useState(getSavedEvents);
  const [authRequired, setAuthRequired] = useState(false);

  const visibleEvents = useMemo(
    () =>
      eventData.filter(
        (event) =>
          activeCategory === "전체" || event.category === activeCategory
      ),
    [activeCategory]
  );

  const toggleSave = (eventId) => {
    if (!user) {
      setAuthRequired(true);
      return;
    }
    const alreadySaved = savedEvents.includes(eventId);
    if (!alreadySaved) {
      awardPoints(`event-save:${eventId}`, 2);
    }
    const nextSavedEvents = alreadySaved
      ? savedEvents.filter((id) => id !== eventId)
      : [...savedEvents, eventId];
    window.localStorage.setItem(
      SAVED_EVENTS_KEY,
      JSON.stringify(nextSavedEvents)
    );
    setSavedEvents(nextSavedEvents);
  };

  return (
    <>
    <section aria-labelledby="event-title" className="event" id="events">
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">MORE TO ENJOY</span>
            <h2 id="event-title">영화관에서 더 즐겁게</h2>
          </div>
          <p className="section-aside">
            CGV 공식 홈에서 확인한 {eventDataUpdatedAt} 스냅샷.
          </p>
        </div>
        <div aria-label="이벤트 카테고리 필터" className="event-tabs" role="group">
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={activeCategory === category ? "active" : ""}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        <div className="event-card-grid">
          {visibleEvents.map((event) => (
            <article className="event-card" key={event.id}>
              <button
                aria-label={`${event.title} 자세히 보기`}
                className="event-card-button"
                onClick={() => setSelectedEvent(event)}
                type="button"
              >
                <EventArtwork className="event-card-artwork" event={event} />
                <span aria-hidden="true" className="event-card-shade" />
                <span className="event-card-content">
                  <span className="event-card-tag">{event.tag}</span>
                  <strong>{event.title}</strong>
                  <span className="event-card-cta">
                    자세히 보기 <FontAwesomeIcon icon={faArrowRight} />
                  </span>
                </span>
              </button>
            </article>
          ))}
        </div>
        <p className="event-disclaimer">
          <FontAwesomeIcon icon={faCalendarDays} />
          포스터를 복제하지 않은 자체 그래픽입니다. 참여 조건은 CGV에서 확인하세요.
        </p>
      </div>
      {selectedEvent && (
        <Dialog
          className="event-dialog"
          onClose={() => setSelectedEvent(null)}
          title={selectedEvent.title}
        >
          <EventArtwork
            className="event-dialog-artwork"
            event={selectedEvent}
          />
          <span className="event-dialog-tag">{selectedEvent.tag}</span>
          <p className="event-dialog-description">
            {selectedEvent.description}
          </p>
          <p className="event-dialog-note">
            이벤트 참여·혜택은 CGV 공식 페이지에서 확인하세요. 관심 저장 시 데모 포인트 2P를 받을 수 있습니다.
          </p>
          <div className="event-dialog-actions">
            <button
              aria-pressed={savedEvents.includes(selectedEvent.id)}
              className="primary-button event-save-button"
              onClick={() => toggleSave(selectedEvent.id)}
              type="button"
            >
              {savedEvents.includes(selectedEvent.id)
                ? "관심 이벤트에 저장됨"
                : "관심 저장 · +2P"}
            </button>
            <a
              className="secondary-button event-source-link"
              href={selectedEvent.sourceUrl}
              rel="noreferrer"
              target="_blank"
            >
              CGV 최신 안내 확인
            </a>
          </div>
        </Dialog>
      )}
    </section>
    {authRequired && (
      <AuthRequiredDialog
        message="이벤트 관심 저장과 포인트 적립은 로그인 후 이용할 수 있어요."
        onClose={() => setAuthRequired(false)}
        onAuthenticated={() => setAuthRequired(false)}
      />
    )}
    </>
  );
}

export default Event;
