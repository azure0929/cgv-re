import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const ACCOUNTS_KEY = "cgv-portfolio-accounts";
const SESSION_KEY = "cgv-portfolio-session";
const POINTS_KEY = "cgv-portfolio-points";

function getPointsByAccount() {
  const stored = window.localStorage.getItem(POINTS_KEY);
  if (!stored) return {};

  const pointsByAccount = JSON.parse(stored);
  if (
    !pointsByAccount ||
    typeof pointsByAccount !== "object" ||
    Array.isArray(pointsByAccount) ||
    Object.values(pointsByAccount).some(
      (wallet) =>
        !wallet ||
        !Number.isFinite(wallet.balance) ||
        !Array.isArray(wallet.awards) ||
        wallet.awards.some((award) => typeof award !== "string")
    )
  ) {
    throw new Error("저장된 포인트 정보를 읽을 수 없습니다.");
  }
  return pointsByAccount;
}

function getAccounts() {
  const stored = window.localStorage.getItem(ACCOUNTS_KEY);
  if (!stored) return [];

  const accounts = JSON.parse(stored);
  if (
    !Array.isArray(accounts) ||
    accounts.some(
      (account) =>
        !account ||
        typeof account.name !== "string" ||
        typeof account.email !== "string" ||
        typeof account.salt !== "string" ||
        typeof account.hash !== "string"
    )
  ) {
    throw new Error("저장된 계정 정보를 읽을 수 없습니다.");
  }
  return accounts;
}

function encodeBytes(bytes) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)));
}

function decodeBytes(value) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

async function passwordHash(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error("안전한 연결(HTTPS)에서 다시 시도해 주세요.");
  }
  const key = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  return window.crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 120000 },
    key,
    256
  );
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = window.sessionStorage.getItem(SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  const [pointsByAccount, setPointsByAccount] = useState(getPointsByAccount);
  const accountKey = user?.email || "guest";
  const points = pointsByAccount[accountKey]?.balance || 0;

  const awardPoints = (actionKey, amount) => {
    if (!user) {
      throw new Error("포인트 적립은 로그인 후 이용할 수 있습니다.");
    }
    if (!actionKey || !Number.isInteger(amount) || amount <= 0) {
      throw new Error("포인트 지급 요청이 올바르지 않습니다.");
    }

    setPointsByAccount((current) => {
      const wallet = current[accountKey] || { balance: 0, awards: [] };
      if (wallet.awards.includes(actionKey)) return current;

      const next = {
        ...current,
        [accountKey]: {
          balance: wallet.balance + amount,
          awards: [...wallet.awards, actionKey],
        },
      };
      window.localStorage.setItem(POINTS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const signup = async ({ name, email, password }) => {
    const accounts = getAccounts();
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    if (trimmedName.length < 2) {
      throw new Error("이름을 두 글자 이상 입력해 주세요.");
    }
    if (password.length < 8) {
      throw new Error("비밀번호를 8자 이상 입력해 주세요.");
    }
    if (accounts.some((account) => account.email === normalizedEmail)) {
      throw new Error("이미 가입된 이메일입니다.");
    }

    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const hash = await passwordHash(password, salt);
    const account = {
      name: trimmedName,
      email: normalizedEmail,
      salt: encodeBytes(salt),
      hash: encodeBytes(hash),
    };

    window.localStorage.setItem(
      ACCOUNTS_KEY,
      JSON.stringify([...accounts, account])
    );
    const nextUser = { name: account.name, email: account.email };
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  };

  const login = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = getAccounts().find(
      (item) => item.email === normalizedEmail
    );
    if (!account) throw new Error("이메일 또는 비밀번호를 확인해 주세요.");

    const candidate = await passwordHash(password, decodeBytes(account.salt));
    const actual = decodeBytes(account.hash);
    const candidateBytes = new Uint8Array(candidate);
    const matches =
      actual.length === candidateBytes.length &&
      actual.every((byte, index) => byte === candidateBytes[index]);
    if (!matches) throw new Error("이메일 또는 비밀번호를 확인해 주세요.");

    const nextUser = { name: account.name, email: account.email };
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  };

  const logout = () => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  const value = { user, signup, login, logout, points, awardPoints };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth는 AuthProvider 안에서 사용해야 합니다.");
  return context;
}

export { AuthProvider, useAuth };
