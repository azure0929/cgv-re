import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import Dialog from "@/common/Dialog";

const trailerBeats = [
  {
    label: "CHAPTER 01 · FIRST LOOK",
    title: "첫 장면, 취향이 열리다",
    description: "포스터 속 분위기와 함께 오늘의 영화에 천천히 빠져들어요.",
  },
  {
    label: "CHAPTER 02 · THE TURN",
    title: "예상 밖의 순간을 만나다",
    description: "이야기의 다음 장면은 극장에서 직접 이어서 경험해 보세요.",
  },
  {
    label: "CHAPTER 03 · YOUR NIGHT",
    title: "오늘의 관람을 시작해요",
    description: "마음이 움직였다면 나에게 맞는 상영 여정을 골라보세요.",
  },
];

function TrailerModal({
  source,
  videoId,
  title,
  poster,
  sourceUrl,
  sourceLabel = "공식 콘텐츠",
  youtubeSearchUrl,
  onClose,
}) {
  const [loadError, setLoadError] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const useStoryboard = !videoId && (!source || loadError);

  return (
    <Dialog
      className="trailer-dialog"
      onClose={onClose}
      title={`${title} 예고편`}
    >
      {useStoryboard ? (
        <div className="trailer-storyboard">
          <div className="storyboard-image">
            {poster && <img alt="" src={poster} />}
            <span className="storyboard-image-shade" />
            <span className="storyboard-play">
              <FontAwesomeIcon icon={faPlay} />
            </span>
            <span className="storyboard-watermark">CGV · STORY PREVIEW</span>
          </div>
          <div aria-live="polite" className="storyboard-copy">
            <span>{trailerBeats[activeBeat].label}</span>
            <h3>{trailerBeats[activeBeat].title}</h3>
            <p>{trailerBeats[activeBeat].description}</p>
          </div>
          <div className="storyboard-controls">
            <button
              aria-label="이전 티저 장면"
              disabled={activeBeat === 0}
              onClick={() => setActiveBeat((beat) => Math.max(0, beat - 1))}
              type="button"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <div aria-label={`${activeBeat + 1} / ${trailerBeats.length} 장면`}>
              {trailerBeats.map((beat, index) => (
                <button
                  aria-label={`${index + 1}번째 장면 보기`}
                  aria-pressed={activeBeat === index}
                  className={activeBeat === index ? "active" : ""}
                  key={beat.label}
                  onClick={() => setActiveBeat(index)}
                  type="button"
                />
              ))}
            </div>
            <button
              aria-label="다음 티저 장면"
              disabled={activeBeat === trailerBeats.length - 1}
              onClick={() =>
                setActiveBeat((beat) =>
                  Math.min(trailerBeats.length - 1, beat + 1)
                )
              }
              type="button"
            >
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
          <p className="trailer-error" role="status">
            실제 예고편 영상이 연결되지 않아 포트폴리오 티저 스토리로 보여드려요.
          </p>
        </div>
      ) : videoId ? (
        <div className="trailer-video-frame">
          <iframe
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=ko`}
            title={`${title} 공식 예고편`}
          />
        </div>
      ) : (
        <video
          className="trailer-video"
          controls
          onError={() => setLoadError(true)}
          playsInline
          poster={poster}
          src={source}
        >
          브라우저에서 동영상을 재생할 수 없습니다.
        </video>
      )}
      {(sourceUrl || (youtubeSearchUrl && !videoId)) && (
        <div className="trailer-attribution">
          {sourceUrl && (
            <span>
              영상·정보 출처:{" "}
              <a href={sourceUrl} rel="noreferrer" target="_blank">
                {sourceLabel}
              </a>
            </span>
          )}
          {youtubeSearchUrl && !videoId && (
            <a href={youtubeSearchUrl} rel="noreferrer" target="_blank">
              YouTube에서 예고편 검색
            </a>
          )}
        </div>
      )}
    </Dialog>
  );
}

export default TrailerModal;
