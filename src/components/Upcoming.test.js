import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Upcoming from "./Upcoming";

test("the detail button reveals upcoming movie information", () => {
  render(
    <MemoryRouter>
      <Upcoming />
    </MemoryRouter>
  );

  const revealButton = screen.getByRole("button", {
    name: "호버 또는 터치로 상세 정보 보기",
  });

  expect(revealButton).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(revealButton);

  const closeButton = screen.getByRole("button", { name: "상세 정보 닫기" });
  expect(closeButton).toHaveAttribute("aria-expanded", "true");
  expect(
    screen.getByText("Marvel Korea 공식 메인 예고편입니다.")
  ).toBeInTheDocument();

  fireEvent.click(closeButton);
  expect(
    screen.getByRole("button", { name: "호버 또는 터치로 상세 정보 보기" })
  ).toHaveAttribute("aria-expanded", "false");
});
