import ProductCard from "./ProductCard";

function ProductList({
  products,
  handleDelete,
  handleUpdate
}) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          handleDelete={handleDelete}
          handleUpdate={handleUpdate}
        />
      ))}
    </div>
  );
}

export default ProductList;