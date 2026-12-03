import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import MovieChart from "./MovieChart";

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
});

test("favoriting a movie and earning points requires login", () => {
  render(
    <MemoryRouter>
      <AuthProvider>
        <MovieChart />
      </AuthProvider>
    </MemoryRouter>
  );

  const favoriteButton = screen.getByRole("button", {
    name: "듄-파트 3 찜하기",
  });
  fireEvent.click(favoriteButton);

  expect(
    screen.getByRole("heading", { name: "로그인이 필요해요" })
  ).toBeInTheDocument();
  expect(favoriteButton).toHaveAttribute("aria-pressed", "false");
});
