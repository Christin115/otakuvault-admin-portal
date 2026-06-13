import {
  useContext,
  useState
} from "react";

import ProductContext from "../context/ProductContext";

import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";

function Products() {
  const {
    products,
    setProducts,
    loading
  } = useContext(ProductContext);

  const [searchTerm, setSearchTerm] =
    useState("");

  function handleDelete(id) {
    fetch(
      `http://localhost:3000/products/${id}`,
      {
        method: "DELETE"
      }
    ).then(() => {
      setProducts(
        products.filter(
          (product) => product.id !== id
        )
      );
    });
  }

  function handleUpdate(id, updates) {
    fetch(
      `http://localhost:3000/products/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type":
            "application/json"
        },
        body: JSON.stringify(updates)
      }
    )
      .then((r) => r.json())
      .then((updatedProduct) => {
        setProducts(
          products.map((product) =>
            product.id === id
              ? updatedProduct
              : product
          )
        );
      });
  }

  const filteredProducts =
    products.filter(
      (product) =>
        product.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||
        product.anime
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
    );

  if (loading)
    return <h2>Loading...</h2>;

  return (
    <div className="page">
      <h2>Products</h2>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ProductList
        products={filteredProducts}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />
    </div>
  );
}

export default Products;