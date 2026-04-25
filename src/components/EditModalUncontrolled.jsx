import React, { useRef } from "react";

function EditModalUncontrolled({ product, onSave, onClose }) {
  const nameRef = useRef();
  const priceRef = useRef();
  const quantityRef = useRef();
  const categoryRef = useRef();
  const shippingRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: product.id,
      name: nameRef.current.value,
      price: priceRef.current.value,
      quantity: quantityRef.current.value,
      category: categoryRef.current.value,
      freeShipping: shippingRef.current.checked,
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Edit Product (Uncontrolled)</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Name</label>
            <input type="text" defaultValue={product.name} ref={nameRef} />
          </div>

          <div className="form-group">
            <label>Product Price</label>
            <input
              type="number"
              defaultValue={product.price}
              ref={priceRef}
            />
          </div>

          <div className="form-group">
            <label>Product Quantity</label>
            <input
              type="number"
              defaultValue={product.quantity}
              ref={quantityRef}
            />
          </div>

          <div className="form-group">
            <label>Product Category</label>
            <input
              type="text"
              defaultValue={product.category}
              ref={categoryRef}
            />
          </div>

          <div className="form-group checkbox-group">
            <input
              type="checkbox"
              defaultChecked={product.freeShipping}
              ref={shippingRef}
            />
            <label>Free Shipping</label>
          </div>

          <div className="modal-actions">
            <button type="submit" className="btn-save">
              Save
            </button>
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditModalUncontrolled;