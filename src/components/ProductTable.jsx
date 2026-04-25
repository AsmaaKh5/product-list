import React, { useState } from "react";
import EditModalControlled from "./EditModalControlled";
import EditModalUncontrolled from "./EditModalUncontrolled";

function ProductTable({ products, onDelete, onUpdate }) {
  const [editingProduct, setEditingProduct] = useState(null);
  const [editMode, setEditMode] = useState(null);  

  const handleEditControlled = (product) => {
    setEditingProduct(product);
    setEditMode("controlled");
  };

  const handleEditUncontrolled = (product) => {
    setEditingProduct(product);
    setEditMode("uncontrolled");
  };

  const handleCloseModal = () => {
    setEditingProduct(null);
    setEditMode(null);
  };

  const handleSave = (updatedProduct) => {
    onUpdate(updatedProduct);
    handleCloseModal();
  };

  return (
    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>id</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Category</th>
            <th>Free Shipping</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                No products added yet.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>${product.price}</td>
                <td>{product.quantity}</td>
                <td>{product.category}</td>
                <td>{product.freeShipping ? " Yes" : " No"}</td>
                <td className="action-buttons">
                  <button
                    className="btn-edit"
                    onClick={() => handleEditControlled(product)}
                    title="Edit (Controlled)"
                  >
                     Edit (C)
                  </button>
                  <button
                    className="btn-edit-uncontrolled"
                    onClick={() => handleEditUncontrolled(product)}
                    title="Edit (Uncontrolled)"
                  >
                     Edit (U)
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(product.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {editMode === "controlled" && editingProduct && (
        <EditModalControlled
          product={editingProduct}
          onSave={handleSave}
          onClose={handleCloseModal}
        />
      )}

      {editMode === "uncontrolled" && editingProduct && (
        <EditModalUncontrolled
          product={editingProduct}
          onSave={handleSave}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default ProductTable;