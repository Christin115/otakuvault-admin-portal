import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import ProductContext from "./context/ProductContext";
import useProducts from "./hooks/useProducts";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import About from "./pages/About";
import "./styles/App.css";

function App() {
  const { products, setProducts, loading } = useProducts();

  return (
    <ProductContext.Provider
      value={{
        products,
        setProducts,
        loading
      }}
    >
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </ProductContext.Provider>
  );
}

export default App;