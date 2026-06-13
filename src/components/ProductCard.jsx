import { useState } from "react";
import "../styles/ProductCard.css";

function ProductCard({
  product,
  handleDelete,
  handleUpdate,
}) {
  const [editingPrice, setEditingPrice] =
    useState(false);

  const [newPrice, setNewPrice] =
    useState(product.price);

  function handlePriceButton() {
    if (!editingPrice) {
      setEditingPrice(true);
      return;
    }

    handleUpdate(product.id, {
      price: Number(newPrice),
    });

    setEditingPrice(false);
  }

  return (
    <div className="product-card">
      <h3>{product.name}</h3>

      <p>
        <strong>Anime:</strong>{" "}
        {product.anime}
      </p>

      <p>{product.description}</p>

      <p>
        <strong>Current Price:</strong> $
        {product.price}
      </p>

      <p>
        <strong>Stock:</strong>{" "}
        {product.stock}
      </p>

      {editingPrice && (
        <input
          type="number"
          min="0"
          step="0.01"
          value={newPrice}
          onChange={(e) =>
            setNewPrice(e.target.value)
          }
          placeholder="Enter new price"
        />
      )}

      <button onClick={handlePriceButton}>
        {editingPrice
          ? "Save Price"
          : "Edit Price"}
      </button>

      <button
        className="delete-btn"
        onClick={() =>
          handleDelete(product.id)
        }
      >
        Delete Product
      </button>
    </div>
  );
}

export default ProductCard;