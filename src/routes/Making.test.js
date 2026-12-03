import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import Making from "./Making";

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
});

test("booking route asks a visitor to log in", () => {
  render(
    <MemoryRouter initialEntries={["/making"]}>
      <AuthProvider>
        <Making />
      </AuthProvider>
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: "로그인이 필요해요" })
  ).toBeInTheDocument();
  expect(
    screen.getByText("예매 여정과 좌석 선택은 로그인 후 이용할 수 있어요.")
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "나만의 영화 시간을 골라보세요." })
  ).not.toBeInTheDocument();
});

test("signed-in booking flow lets a visitor choose a seat and stops before payment", () => {
  window.sessionStorage.setItem(
    "cgv-portfolio-session",
    JSON.stringify({ name: "Test", email: "test@example.com" })
  );
  render(
    <MemoryRouter initialEntries={["/making"]}>
      <AuthProvider>
        <Making />
      </AuthProvider>
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole("button", { name: "다음" }));
  fireEvent.click(screen.getByRole("button", { name: "다음" }));
  fireEvent.click(screen.getByRole("button", { name: /10:20/ }));
  fireEvent.click(screen.getByRole("button", { name: "다음" }));
  fireEvent.click(
    screen.getByRole("button", { name: "A열 3번 좌석 선택 가능" })
  );
  fireEvent.click(
    screen.getByRole("button", { name: "선택 정보 확인" })
  );

  expect(screen.getAllByText("A3").length).toBeGreaterThan(0);
  fireEvent.click(
    screen.getByRole("button", { name: "결제 전 단계 확인" })
  );

  expect(
    screen.getByRole("heading", { name: "결제 전 단계까지 체험했어요." })
  ).toBeInTheDocument();
  expect(screen.getByText(/실제 예매나 좌석 선점, 결제는 이루어지지 않았습니다/))
    .toBeInTheDocument();
});
