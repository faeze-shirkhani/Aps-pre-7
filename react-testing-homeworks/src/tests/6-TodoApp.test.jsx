import {render, screen} from "@testing-library/react"
import {userEvent} from "@testing-library/user-event"
import TodoContainer from "../components/6-TodoApp/TodoContainer"
import {expect} from "vitest"

describe('render todolist', () => {
    it('should type in input and display the item in list ', async() => {
        const user = userEvent.setup()

        render(<TodoContainer/>)

        const button = screen.getByRole("button", {name: /add todo/i})
        const input = screen.getByPlaceholderText(/write a todo/i)

        await user.type(input, "new task")
        await user.click(button)

        const listitem = screen.getByRole("listitem")
        expect(listitem).toHaveTextContent("new task")
    });
});