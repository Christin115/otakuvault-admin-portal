import {
  render,
  screen
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import { useState } from "react";

import SearchBar from "../src/components/SearchBar";

function TestComponent() {
  const [searchTerm, setSearchTerm] =
    useState("");

  return (
    <SearchBar
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
    />
  );
}

describe("SearchBar", () => {
  test("updates search value", async () => {
    render(<TestComponent />);

    const input =
      screen.getByPlaceholderText(
        /search products/i
      );

    await userEvent.type(
      input,
      "Luffy"
    );

    expect(input).toHaveValue(
      "Luffy"
    );
  });
});