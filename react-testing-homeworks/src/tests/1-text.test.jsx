import { expect } from "vitest";
import Text from "../components/1-Text/Text";
import {render, screen} from "@testing-library/react"


describe('text componet', () => {
    test('should render heading test', () => {
        const mockProps = "hello user"
        render(<Text headingText={mockProps}/>)

        expect(screen.getByText(/hello user/i)).toBeInTheDocument()
        expect(screen.getByText(/Welcome To APS/i)).toBeInTheDocument()
    });
});