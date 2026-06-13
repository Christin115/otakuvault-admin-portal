import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "../src/components/Navbar";

describe("Navbar", () => {
  test("renders all navigation links", () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    expect(
      screen.getByText(/home/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/products/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/add product/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/about/i)
    ).toBeInTheDocument();
  });
});