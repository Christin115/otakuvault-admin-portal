import {
  render,
  screen
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import ProductCard from "../src/components/ProductCard";

describe("ProductCard", () => {
  test("delete button fires callback", async () => {
    const mockDelete = vi.fn();

    render(
      <ProductCard
        product={{
          id: 1,
          name: "Luffy Figure",
          anime: "One Piece",
          description: "Figure",
          price: 49.99,
          stock: 5
        }}
        handleDelete={mockDelete}
        handleUpdate={vi.fn()}
      />
    );

    const button =
      screen.getByText(/delete/i);

    await userEvent.click(button);

    expect(mockDelete)
      .toHaveBeenCalled();
  });
});