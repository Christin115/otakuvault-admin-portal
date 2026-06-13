import {
  render,
  screen
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import ProductForm from "../src/components/ProductForm";

describe("ProductForm", () => {
  test("accepts input", async () => {
    const mockAddProduct = vi.fn();

    render(
      <ProductForm
        addProduct={mockAddProduct}
      />
    );

    const nameInput =
      screen.getByLabelText(
        /product name/i
      );

    await userEvent.type(
      nameInput,
      "Naruto Figure"
    );

    expect(nameInput).toHaveValue(
      "Naruto Figure"
    );
  });
});