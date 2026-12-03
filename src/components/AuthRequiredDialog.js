import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import Dialog from "@/common/Dialog";
import AuthDialog from "@/components/AuthDialog";

function AuthRequiredDialog({ message, onClose, onAuthenticated }) {
  const [authMode, setAuthMode] = useState("");

  if (authMode) {
    return (
      <AuthDialog
        mode={authMode}
        onClose={() => setAuthMode("")}
        onSuccess={() => {
          if (onAuthenticated) onAuthenticated();
          else setAuthMode("");
        }}
      />
    );
  }

  return (
    <Dialog
      className="auth-required-dialog"
      onClose={onClose}
      title="로그인이 필요해요"
    >
      <div className="auth-required-content">
        <span aria-hidden="true" className="auth-required-icon">
          <FontAwesomeIcon icon={faLock} />
        </span>
        <p>{message || "로그인 후 이용할 수 있는 기능이에요."}</p>
        <span>로그인하고 나만의 영화 경험을 이어가세요.</span>
      </div>
      <div className="auth-required-actions">
        <button
          className="primary-button"
          onClick={() => setAuthMode("login")}
          type="button"
        >
          로그인하기
        </button>
        <button
          className="secondary-button"
          onClick={() => setAuthMode("signup")}
          type="button"
        >
          회원가입
        </button>
      </div>
      <button className="auth-required-later" onClick={onClose} type="button">
        나중에 할게요
      </button>
    </Dialog>
  );
}

export default AuthRequiredDialog;
