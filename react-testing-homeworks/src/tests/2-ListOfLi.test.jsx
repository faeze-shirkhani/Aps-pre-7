import {render, screen} from "@testing-library/react"
import ListOfLi from "../components/2-ListOfLi/ListOfLi"
import {expect} from "vitest"

it('renders correct number of items', () => {
    const arr = ["john", "sam", "jasem", "tom"]
    render(<ListOfLi usernames={arr}/>)

    const liElement = screen.getAllByRole("listitem")
    expect(liElement).toHaveLength(4)
});