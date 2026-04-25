import React, { useState } from "react";

function ProductForm({ onAddProduct }) {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productQuantity, setProductQuantity] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [freeShipping, setFreeShipping] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!productName || !productPrice || !productQuantity || !productCategory) {
      alert("Please fill all fields!");
      return;
    }

    const newProduct = {
      name: productName,
      price: productPrice,
      quantity: productQuantity,
      category: productCategory,
      freeShipping: freeShipping,
    };

    onAddProduct(newProduct);

    setProductName("");
    setProductPrice("");
    setProductQuantity("");
    setProductCategory("");
    setFreeShipping(false);
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Product Name</label>
        <input
          type="text"
          placeholder="Enter Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Product Price</label>
        <input
          type="number"
          placeholder="Enter Product Price"
          value={productPrice}
          onChange={(e) => setProductPrice(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Product Quantity</label>
        <input
          type="number"
          placeholder="Quantity"
          value={productQuantity}
          onChange={(e) => setProductQuantity(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Product Category</label>
        <input
          type="text"
          placeholder="Category"
          value={productCategory}
          onChange={(e) => setProductCategory(e.target.value)}
        />
      </div>

      <div className="form-group checkbox-group">
        <input
          type="checkbox"
          checked={freeShipping}
          onChange={(e) => setFreeShipping(e.target.checked)}
        />
        <label>Free Shipping</label>
      </div>

      <button type="submit" className="btn-add">
        Add New Product
      </button>
    </form>
  );
}

export default ProductForm;