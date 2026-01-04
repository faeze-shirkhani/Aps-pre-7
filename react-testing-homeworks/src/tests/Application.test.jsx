import { render, screen, logRoles } from "@testing-library/react";
import { Application } from "../components/optional/Application/application";
import { beforeEach, expect, it, vi } from "vitest";
import {userEvent} from "@testing-library/user-event"


describe("job form", () => {
  it("render headings", () => {
    const { container } = render(<Application />);
    logRoles(container);
    const headings = screen.getAllByRole("heading");
    expect(headings).toHaveLength(2);
  });

  it("render form elements", () => {
    render(<Application />);

    const expectedFields = [
      { role: "textbox", name: /name/i },
      { role: "combobox", name: /job location/i },
      // {role : "checkbox", name: /""/i},
      { role: "button", name: /submit/i },
    ];

    expectedFields.forEach(({ role, name }) => {
      expect(screen.getByRole(role, { name })).toBeInTheDocument();
    });
  });

  it('select options', async() => {
    const user = userEvent.setup()

    render(<Application/>)


    await user.selectOptions(screen.getByRole("combobox"), ["United States"])

    expect(screen.getByRole("combobox")).toHaveValue("US")
  });
});
