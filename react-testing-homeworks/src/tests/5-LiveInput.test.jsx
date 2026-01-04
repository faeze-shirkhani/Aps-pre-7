import { render, screen } from "@testing-library/react";
import LiveInput from "../components/5-LiveInput/LiveInput";
import { userEvent } from "@testing-library/user-event";
import { expect } from "vitest";

describe('liveinput', () => {
    it('should display the entered text in input', async() => {
        const user = userEvent.setup()

        render(<LiveInput/>)
        const input = screen.getByRole("textbox")
        await user.type(input, "salam salammm")

        expect(screen.getByRole("heading")).toHaveTextContent("salam salammm")
        expect(screen.getByText("salam salammm")).toBeInTheDocument()
    });
});