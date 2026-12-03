import { fireEvent, render, screen } from "@testing-library/react";
import { act } from "react";
import { AuthProvider } from "@/context/AuthContext";
import DoomsdayChallenge from "./DoomsdayChallenge";

beforeEach(() => {
  window.localStorage.clear();
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

function revealSignals() {
  for (let index = 0; index < 4; index += 1) {
    act(() => {
      jest.advanceTimersByTime(680);
    });
  }
}

test("signal mission awards participation and completion once per day", () => {
  window.sessionStorage.setItem(
    "cgv-portfolio-session",
    JSON.stringify({ name: "Test", email: "test@example.com" })
  );
  render(
    <AuthProvider>
      <DoomsdayChallenge />
    </AuthProvider>
  );

  fireEvent.click(screen.getByRole("button", { name: "미션 시작하기" }));
  expect(screen.getByText("3 P")).toBeInTheDocument();

  revealSignals();
  fireEvent.click(screen.getByRole("button", { name: "별 신호" }));
  fireEvent.click(screen.getByRole("button", { name: "번개 신호" }));
  fireEvent.click(screen.getByRole("button", { name: "펄스 신호" }));
  fireEvent.click(screen.getByRole("button", { name: "코어 신호" }));
  expect(screen.getByText("13 P")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "다시 도전하기" }));
  expect(screen.getByText("13 P")).toBeInTheDocument();

  revealSignals();
  fireEvent.click(screen.getByRole("button", { name: "별 신호" }));
  fireEvent.click(screen.getByRole("button", { name: "번개 신호" }));
  fireEvent.click(screen.getByRole("button", { name: "펄스 신호" }));
  fireEvent.click(screen.getByRole("button", { name: "코어 신호" }));
  expect(screen.getByText("13 P")).toBeInTheDocument();
});

test("signal mission requires login before awarding points", () => {
  window.sessionStorage.clear();
  render(
    <AuthProvider>
      <DoomsdayChallenge />
    </AuthProvider>
  );

  fireEvent.click(screen.getByRole("button", { name: "미션 시작하기" }));

  expect(
    screen.getByRole("heading", { name: "로그인이 필요해요" })
  ).toBeInTheDocument();
  expect(screen.getByText("로그인 후 확인")).toBeInTheDocument();
  expect(screen.queryByText("3 P")).not.toBeInTheDocument();
});
