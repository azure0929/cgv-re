import { fireEvent, render, screen } from "@testing-library/react";
import { AuthProvider } from "@/context/AuthContext";
import Event from "./Event";

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
});

test("saved event interest remains available after remounting", () => {
  window.sessionStorage.setItem(
    "cgv-portfolio-session",
    JSON.stringify({ name: "Test", email: "test@example.com" })
  );
  const firstRender = render(
    <AuthProvider>
      <Event />
    </AuthProvider>
  );

  fireEvent.click(
    screen.getByRole("button", {
      name: "〈듄-파트 3〉 IMAX 사전예매 이벤트 자세히 보기",
    })
  );
  fireEvent.click(screen.getByRole("button", { name: "관심 저장 · +2P" }));
  expect(
    screen.getByRole("button", { name: "관심 이벤트에 저장됨" })
  ).toBeInTheDocument();

  firstRender.unmount();
  render(
    <AuthProvider>
      <Event />
    </AuthProvider>
  );
  fireEvent.click(
    screen.getByRole("button", {
      name: "〈듄-파트 3〉 IMAX 사전예매 이벤트 자세히 보기",
    })
  );

  expect(
    screen.getByRole("button", { name: "관심 이벤트에 저장됨" })
  ).toBeInTheDocument();
});

test("saving event interest requires login", () => {
  render(
    <AuthProvider>
      <Event />
    </AuthProvider>
  );

  fireEvent.click(
    screen.getByRole("button", {
      name: "〈듄-파트 3〉 IMAX 사전예매 이벤트 자세히 보기",
    })
  );
  fireEvent.click(screen.getByRole("button", { name: "관심 저장 · +2P" }));

  expect(
    screen.getByRole("heading", { name: "로그인이 필요해요" })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "관심 저장 · +2P" })
  ).toBeInTheDocument();
});
