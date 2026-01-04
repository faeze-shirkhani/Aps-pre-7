import {render, screen} from "@testing-library/react"
import Greet from "../components/3-Greet/Greet"
import { expect } from "vitest";


describe('Greet function', () => {
    test('render just hello when no name is passed', () => {
        render(<Greet/>)
        const element = screen.getByText(/hello/i)
        expect(element).toBeInTheDocument()
        expect(element.textContent).toBe("hello ") 
    });
    test('should display the correct text', () => {
       render(<Greet name={"faeze"}/>) 
       expect(screen.getByText(/faeze/i)).toBeInTheDocument()
    });
});