
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AddToCart from "./AddToCard.jsx";

describe("it renders Add To Cart Button initially", () => {
    it("renders the Add to Cart button", () => {
        render(<AddToCart />);
        expect(screen.getByRole("button", { name: /add to cart/i })).toBeInTheDocument();
    });
});

