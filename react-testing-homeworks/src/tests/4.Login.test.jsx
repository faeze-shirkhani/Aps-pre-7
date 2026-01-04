import { render, screen } from "@testing-library/react";
import Login from "../components/4-Login/Login";
import { userEvent } from "@testing-library/user-event";
import { expect } from "vitest";

it("should toggle button", async () => {
  const user = userEvent.setup();

  render(<Login />);

  const button = screen.getByRole("button");
  //1
  expect(button).toHaveTextContent(/login/i);

  //2
  await user.click(button);
  expect(button).toHaveTextContent(/logout/i);

  //3
  await user.click(button);
  expect(button).toHaveTextContent(/login/i);
});
