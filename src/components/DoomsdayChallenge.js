import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faCircle,
  faRotateRight,
  faSquare,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import AuthRequiredDialog from "@/components/AuthRequiredDialog";
import { useAuth } from "@/context/AuthContext";
import "@/scss/DoomsdayChallenge.scss";

const signals = [
  { id: "star", label: "별", icon: faStar },
  { id: "pulse", label: "펄스", icon: faCircle },
  { id: "bolt", label: "번개", icon: faBolt },
  { id: "core", label: "코어", icon: faSquare },
];
const sequence = ["star", "bolt", "pulse", "core"];

function getLocalDay() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function DoomsdayChallenge() {
  const { user, points, awardPoints } = useAuth();
  const [phase, setPhase] = useState("idle");
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [input, setInput] = useState([]);
  const [authRequired, setAuthRequired] = useState(false);
  const [message, setMessage] = useState(
    "네 개의 신호를 순서대로 기억해 보세요."
  );
  const day = getLocalDay();

  useEffect(() => {
    if (phase !== "reveal") return undefined;

    const timer = window.setTimeout(() => {
      if (highlightIndex < sequence.length - 1) {
        setHighlightIndex((current) => current + 1);
      } else {
        setHighlightIndex(-1);
        setPhase("input");
        setMessage("기억한 순서대로 신호를 눌러주세요.");
      }
    }, 680);

    return () => window.clearTimeout(timer);
  }, [highlightIndex, phase]);

  const startChallenge = () => {
    if (!user) {
      setAuthRequired(true);
      return;
    }
    awardPoints(`signal-entry:${day}`, 3);
    setInput([]);
    setHighlightIndex(0);
    setPhase("reveal");
    setMessage("신호를 기억하세요.");
  };

  const selectSignal = (signalId) => {
    if (phase !== "input") return;
    if (!user) {
      setPhase("idle");
      setAuthRequired(true);
      return;
    }

    const nextInput = [...input, signalId];
    if (sequence[nextInput.length - 1] !== signalId) {
      setInput([]);
      setPhase("error");
      setMessage("순서가 달라요. 신호를 다시 확인해 도전해 보세요.");
      return;
    }

    setInput(nextInput);
    if (nextInput.length === sequence.length) {
      awardPoints(`signal-clear:${day}`, 10);
      setPhase("success");
      setMessage("신호 복구 성공! 오늘의 기록을 완성했어요.");
      return;
    }

    setMessage(`${nextInput.length} / ${sequence.length} 신호를 복구했어요.`);
  };

  return (
    <>
    <section
      aria-labelledby="doomsday-challenge-title"
      className="doomsday-challenge"
      id="doomsday-challenge"
    >
      <div className="section-shell doomsday-challenge-layout">
        <div className="doomsday-challenge-copy">
          <span className="eyebrow">INTERACTIVE MISSION · 01</span>
          <h2 id="doomsday-challenge-title">
            신호를 기억하고
            <br />
            오늘의 기록을 지켜요.
          </h2>
          <p>
            번지는 신호를 기억해 순서대로 터치하세요. 참여와 성공 보상은
            브라우저에 저장되는 데모 포인트입니다.
          </p>
          <div className="doomsday-challenge-reward">
            <span>내 포인트</span>
            {user ? (
              <strong>{points.toLocaleString()} P</strong>
            ) : (
              <button
                onClick={() => setAuthRequired(true)}
                type="button"
              >
                로그인 후 확인
              </button>
            )}
          </div>
          <small className="doomsday-challenge-note">
            참여 +3P · 성공 +10P · 각각 하루 한 번 · 현금 가치가 없는 포트폴리오용
          </small>
        </div>

        <div className="signal-game">
          <div className="signal-game-heading">
            <div>
              <span>DOOMSDAY SIGNAL</span>
              <strong>복구 미션</strong>
            </div>
            <span className="signal-game-day">{day.replace(/-/g, ".")}</span>
          </div>
          <div aria-label="신호 버튼" className="signal-pads">
            {signals.map((signal) => {
              const isHighlighted =
                phase === "reveal" && sequence[highlightIndex] === signal.id;
              const isPressed =
                phase === "input" && input[input.length - 1] === signal.id;
              return (
                <button
                  aria-label={`${signal.label} 신호`}
                  aria-pressed={isHighlighted || isPressed}
                  className={`signal-pad signal-pad--${signal.id} ${
                    isHighlighted ? "is-lit" : ""
                  }`}
                  disabled={phase !== "input"}
                  key={signal.id}
                  onClick={() => selectSignal(signal.id)}
                  type="button"
                >
                  <FontAwesomeIcon icon={signal.icon} />
                  <span>{signal.label}</span>
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="signal-game-message" role="status">
            {message}
          </p>
          {phase === "idle" || phase === "error" || phase === "success" ? (
            <button
              className="signal-game-start"
              onClick={startChallenge}
              type="button"
            >
              {phase === "idle" ? "미션 시작하기" : "다시 도전하기"}
              <FontAwesomeIcon icon={faRotateRight} />
            </button>
          ) : (
            <span className="signal-game-progress">
              {phase === "reveal"
                ? `순서를 기억하세요 · ${highlightIndex + 1} / ${sequence.length}`
                : `${input.length} / ${sequence.length} 입력`}
            </span>
          )}
        </div>
      </div>
    </section>
    {authRequired && (
      <AuthRequiredDialog
        message="미션 참여와 포인트 적립은 로그인 후 이용할 수 있어요."
        onClose={() => setAuthRequired(false)}
        onAuthenticated={() => setAuthRequired(false)}
      />
    )}
    </>
  );
}

export default DoomsdayChallenge;
