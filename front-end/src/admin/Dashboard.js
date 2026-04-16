// File: Dashboard.js
import React, { useEffect, useState } from "react";
import { fetchAllProducts } from "../api/api";
import Sidebar from "./components/Sidebar";
import "../css_admin/Dashboard.css";

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchAllProducts();
      if (data && typeof data === "object") {
        const mergedProducts = Object.values(data).flat();
        setProducts(mergedProducts);
      }
    };
    loadProducts();
  }, []);

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="dashboard-main-content">
        <div className="product-grid">
          {products.length === 0 ? (
            <p className="no-products">No products found.</p>
          ) : (
            products.map((product) => {
              const imageUrl =
                product.images && product.images.length > 0
                  ? `http://localhost:5000${product.images[0]}`
                  : "/fallback.jpg";

              return (
                <div key={product._id} className="product-card">
                  <img src={imageUrl} alt={product.name} className="product-img" />
                  <div className="product-details">
                    <h3>{product.name}</h3>
                    <p className="product-meta">₹{product.price}</p>
                    <p className="product-meta">
                      Brand: {product.brand || product.category}
                    </p>
                    <p className="product-meta">Description: {product.description}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;



