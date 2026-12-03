import { fireEvent, render, screen, within } from "@testing-library/react";
import { AuthProvider } from "@/context/AuthContext";
import Store from "./Store";

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
});

test("adding a store product to the cart requires login", () => {
  render(
    <AuthProvider>
      <Store />
    </AuthProvider>
  );

  fireEvent.click(
    screen.getByRole("button", {
      name: "짱구 댄서즈 피규어 장바구니에 담기",
    })
  );

  expect(
    screen.getByRole("heading", { name: "로그인이 필요해요" })
  ).toBeInTheDocument();
  expect(screen.getByText("장바구니는 로그인 후 이용할 수 있어요."))
    .toBeInTheDocument();
});

test("a signed-in user can add a product and view the cart", () => {
  window.sessionStorage.setItem(
    "cgv-portfolio-session",
    JSON.stringify({ name: "Test", email: "test@example.com" })
  );
  render(
    <AuthProvider>
      <Store />
    </AuthProvider>
  );

  fireEvent.click(
    screen.getByRole("button", {
      name: "짱구 댄서즈 피규어 장바구니에 담기",
    })
  );
  fireEvent.click(
    screen.getByRole("button", { name: "장바구니 보기, 1개 상품" })
  );

  expect(screen.getByRole("heading", { name: "장바구니" })).toBeInTheDocument();
  expect(
    within(screen.getByRole("dialog")).getByText("짱구 댄서즈 피규어")
  ).toBeInTheDocument();
});
