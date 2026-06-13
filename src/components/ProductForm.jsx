import "../styles/Form.css";

import {
  useState,
  useId,
  useRef,
  useEffect
} from "react";

function ProductForm({ addProduct }) {
  const nameId = useId();

  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const [formData, setFormData] =
    useState({
      name: "",
      anime: "",
      description: "",
      price: "",
      stock: ""
    });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    addProduct({
      ...formData,
      price: Number(
        formData.price
      ),
      stock: Number(
        formData.stock
      )
    });

    setFormData({
      name: "",
      anime: "",
      description: "",
      price: "",
      stock: ""
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={nameId}>
        Product Name
      </label>

      <input
        id={nameId}
        ref={inputRef}
        name="name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        name="anime"
        placeholder="Anime"
        value={formData.anime}
        onChange={handleChange}
      />

      <input
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <input
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
      />

      <input
        name="stock"
        placeholder="Stock"
        value={formData.stock}
        onChange={handleChange}
      />

      <button type="submit">
        Add Product
      </button>
    </form>
  );
}

export default ProductForm;