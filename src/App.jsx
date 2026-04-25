import React, { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [nextId, setNextId] = useState(1);

  const addProduct = (product) => {
    setProducts((prev) => [...prev, { ...product, id: nextId }]);
    setNextId((prev) => prev + 1);
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  return (
    <div className="app-container">
      <h1 className="title">Product List</h1>
      <ProductForm onAddProduct={addProduct} />
      <ProductTable
        products={products}
        onDelete={deleteProduct}
        onUpdate={updateProduct}
      />
    </div>
  );
}

export default App;