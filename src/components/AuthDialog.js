import { useState } from "react";
import Dialog from "@/common/Dialog";
import { useAuth } from "@/context/AuthContext";

function AuthDialog({ mode: initialMode, onClose, onSuccess }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [consented, setConsented] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login, signup } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "signup") {
        await signup({ name, email, password });
      } else {
        await login({ email, password });
      }
      if (onSuccess) onSuccess();
      else onClose();
    } catch (submitError) {
      setError(submitError.message || "요청을 처리하지 못했습니다.");
    } finally {
      setBusy(false);
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
  };

  return (
    <Dialog
      className="auth-dialog"
      onClose={onClose}
      title={mode === "signup" ? "CGV 시작하기" : "다시 만나 반가워요"}
    >
      <div className="auth-tabs" role="group" aria-label="계정 메뉴">
        <button
          aria-pressed={mode === "login"}
          className={mode === "login" ? "active" : ""}
          onClick={() => switchMode("login")}
          type="button"
        >
          로그인
        </button>
        <button
          aria-pressed={mode === "signup"}
          className={mode === "signup" ? "active" : ""}
          onClick={() => switchMode("signup")}
          type="button"
        >
          회원가입
        </button>
      </div>
      <p className="auth-caption">
        영화 취향과 예매 여정을 한곳에서 관리해요.
        <span>포트폴리오 데모 계정은 이 브라우저에만 저장됩니다.</span>
      </p>
      <form className="auth-form" onSubmit={handleSubmit}>
        {mode === "signup" && (
          <label>
            이름
            <input
              autoComplete="name"
              maxLength={30}
              minLength={2}
              onChange={(event) => setName(event.target.value)}
              placeholder="이름을 입력해 주세요"
              required
              value={name}
            />
          </label>
        )}
        <label>
          이메일
          <input
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            required
            type="email"
            value={email}
          />
        </label>
        <label>
          비밀번호
          <input
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            minLength={mode === "signup" ? 8 : undefined}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={mode === "signup" ? "8자 이상 입력해 주세요" : "비밀번호"}
            required
            type="password"
            value={password}
          />
        </label>
        {mode === "signup" && (
          <label className="auth-consent">
            <input
              checked={consented}
              onChange={(event) => setConsented(event.target.checked)}
              required
              type="checkbox"
            />
            <span>데모 계정 생성 및 브라우저 저장에 동의합니다.</span>
          </label>
        )}
        {error && (
          <p className="form-message error" role="alert">
            {error}
          </p>
        )}
        <button
          className="primary-button auth-submit"
          disabled={busy || (mode === "signup" && !consented)}
          type="submit"
        >
          {busy ? "확인 중..." : mode === "signup" ? "계정 만들기" : "로그인"}
        </button>
      </form>
      <p className="auth-security">
        비밀번호는 PBKDF2 해시로만 저장되며, 실제 서비스 인증·계정 복구 기능은
        연결되어 있지 않습니다.
      </p>
    </Dialog>
  );
}

export default AuthDialog;
