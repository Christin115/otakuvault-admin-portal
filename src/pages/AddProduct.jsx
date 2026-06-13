import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import ProductContext from "../context/ProductContext";
import ProductForm from "../components/ProductForm";

function AddProduct() {
  const { products, setProducts } =
    useContext(ProductContext);

  const navigate = useNavigate();

  function addProduct(product) {
    fetch(
      "http://localhost:3000/products",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json"
        },
        body: JSON.stringify(product)
      }
    )
      .then((r) => r.json())
      .then((newProduct) => {
        setProducts([
          ...products,
          newProduct
        ]);

        navigate("/products");
      });
  }

  return (
    <div className="page">
      <h2>Add Product</h2>

      <ProductForm
        addProduct={addProduct}
      />
    </div>
  );
}

export default AddProduct;