import React, { useRef } from "react";

function ProductFormUncontrolled({ onAddProduct }) {
  const nameRef = useRef();
  const priceRef = useRef();
  const quantityRef = useRef();
  const categoryRef = useRef();
  const shippingRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      name: nameRef.current.value,
      price: priceRef.current.value,
      quantity: quantityRef.current.value,
      category: categoryRef.current.value,
      freeShipping: shippingRef.current.checked,
    };

    if (
      !newProduct.name ||
      !newProduct.price ||
      !newProduct.quantity ||
      !newProduct.category
    ) {
      alert("Please fill all fields!");
      return;
    }

    onAddProduct(newProduct);

    nameRef.current.value = "";
    priceRef.current.value = "";
    quantityRef.current.value = "";
    categoryRef.current.value = "";
    shippingRef.current.checked = false;
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Product Name</label>
        <input type="text" placeholder="Enter Product Name" ref={nameRef} />
      </div>

      <div className="form-group">
        <label>Product Price</label>
        <input type="number" placeholder="Enter Product Price" ref={priceRef} />
      </div>

      <div className="form-group">
        <label>Product Quantity</label>
        <input type="number" placeholder="Quantity" ref={quantityRef} />
      </div>

      <div className="form-group">
        <label>Product Category</label>
        <input type="text" placeholder="Category" ref={categoryRef} />
      </div>

      <div className="form-group checkbox-group">
        <input type="checkbox" ref={shippingRef} />
        <label>Free Shipping</label>
      </div>

      <button type="submit" className="btn-add">
        Add New Product
      </button>
    </form>
  );
}

export default ProductFormUncontrolled;