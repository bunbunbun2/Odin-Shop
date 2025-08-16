
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "../../src/pages/Home/HomePage.jsx";

describe("Home Page", ()=> {
    it("renders correct heading", () => {
        render(<HomePage />);
        const mainHeading = screen.getByText(/home/i);

        expect(mainHeading).toBeInTheDocument();
    })
});