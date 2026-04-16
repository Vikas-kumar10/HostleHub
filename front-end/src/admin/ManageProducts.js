import React, { useEffect, useState } from "react";
import { fetchAllProducts, deleteProduct, updateProduct } from "../api/api";
import Sidebar from "./components/Sidebar";
import "../css_admin/ManageProducts.css";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchAllProducts();
      if (data && typeof data === "object") {
        const merged = Object.values(data).flat();
        setProducts(merged);
      }
    };
    loadProducts();
  }, []);

  const handleDelete = async (id, collectionName) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    const success = await deleteProduct(id, collectionName);
    if (success) {
      setProducts(products.filter((p) => p._id !== id));
    }
  };

  const handleEditChange = (e) => {
    setEditProduct({ ...editProduct, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    if (!editProduct.collectionName || !editProduct._id) {
      alert("Missing product ID or collection name");
      return;
    }

    const updated = await updateProduct(
      editProduct._id,
      editProduct.collectionName,
      editProduct
    );
    if (updated) {
      setProducts((prev) =>
        prev.map((p) =>
          p._id === updated._id && p.collectionName === updated.collectionName
            ? updated
            : p
        )
      );
      setEditProduct(null);
      alert("Product updated successfully!");
    } else {
      alert("Update failed. Please check the server response.");
    }
  };

  const renderEditForm = (product) => {
    return (
      <div className="edit-form">
        <h3>Editing: {product.brand || product.model || product.type}</h3>
        {renderCollectionFields(product)}
        <button onClick={handleUpdate}>Update</button>
        <button onClick={() => setEditProduct(null)}>Cancel</button>
      </div>
    );
  };

  const renderCollectionFields = (product) => {
    const fields = {
      bikes: [
        "brand", "model", "price", "condition", "hostelName", "contact",
        "description", "engineCapacity", "mileage", "year",
        "insurance", "registrationNumber"
      ],
      cycles: [
        "type", "brand", "price", "condition", "hostelName",
        "contact", "description"
      ],
      phones: [
        "brand", "model", "price", "condition", "storage", "batteryHealth",
        "screenCondition", "warranty", "negotiable", "reason",
        "purchaseDate", "hostelName", "contact", "description"
      ],
      laptops: [
        "brand", "model", "price", "condition", "hostelName", "contact",
        "description", "processor", "ram", "storage", "graphicsCard",
        "batteryHealth", "operatingSystem"
      ],
      gadgets: [
        "type", "brand", "model", "price", "condition", "warranty",
        "hostelName", "contact", "description"
      ]
    };

    return fields[product.collectionName]?.map((field) => (
      <input
        key={field}
        type={field === "price" || field === "year" || field === "mileage" ? "number" : "text"}
        name={field}
        value={editProduct[field] || ""}
        onChange={handleEditChange}
        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
      />
    ));
  };

  return (
    <div className="manage-products">
      <Sidebar />
      <div className="content">
        <h2>Manage Products</h2>
        <div className="product-list">
          {products.map((product) => {
            const imageUrl =
              product.images && product.images.length > 0
                ? `http://localhost:5000${product.images[0]}`
                : "/fallback.jpg";

            return (
              <div className="product-card" key={product._id}>
                <img
                  src={imageUrl}
                  alt={product.brand || product.model || product.type}
                  className="product-image"
                />
                <h4>{product.brand || product.model || product.type}</h4>
                <p>Price: ₹{product.price}</p>
                <p>Condition: {product.condition}</p>
                <button onClick={() => setEditProduct(product)}>Edit</button>
                <button
                  onClick={() => handleDelete(product._id, product.collectionName)}
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
        {editProduct && renderEditForm(editProduct)}
      </div>
    </div>
  );
};

export default ManageProducts;


