import {
  render,
  screen
} from "@testing-library/react";

import {
  MemoryRouter
} from "react-router-dom";

import Home from "../src/pages/Home";

describe("Routing", () => {
  test("renders home page", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByText(
        /welcome to otakuvault/i
      )
    ).toBeInTheDocument();
  });
});