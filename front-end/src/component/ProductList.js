import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/ProductList.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FaWhatsapp, FaPlus, FaUserCircle } from "react-icons/fa";
import { fetchAllProducts, fetchUserData } from "../api/api";
import ProductCard from "./ProductCard";
import UserSidebar from "./UserSidebar";

const ProductList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const storedUserId = localStorage.getItem("userId");

        if (!storedUserId) {
          console.error("❌ No user ID found in localStorage");
        } else {
          const userData = await fetchUserData(storedUserId);
          if (userData) {
            setUser(userData);
          }
        }

        const data = await fetchAllProducts();
        if (data) {
          const mergedProducts = [
            ...(data.bikes || []).map((item) => ({ ...item, category: "Bike" })),
            ...(data.cycles || []).map((item) => ({ ...item, category: "Cycle" })),
            ...(data.phones || []).map((item) => ({ ...item, category: "Phone" })),
            ...(data.laptops || []).map((item) => ({ ...item, category: "Laptop" })),
            ...(data.gadgets || []).map((item) => ({ ...item, category: "Gadget" })),
          ];
          setProducts(mergedProducts);
        }
      } catch (error) {
        console.error("❌ Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    alert("Logged out successfully!");
    setShowSidebar(false);
    navigate("/LoginForm");
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.brand?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="navbar">
        <div className="company-name">HostelHub</div>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-btn">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
        </div>
        <div className="category-dropdown">
          <select onChange={(e) => setCategory(e.target.value)}>
            <option value="all">Categories</option>
            <option value="Bike">Bikes</option>
            <option value="Cycle">Cycles</option>
            <option value="Phone">Phones</option>
            <option value="Laptop">Laptops</option>
            <option value="Gadget">Gadgets</option>
          </select>
        </div>

        <button className="cart-btn" onClick={() => navigate("/Cart")}>
          <FontAwesomeIcon icon={faShoppingCart} />
        </button>
        <button className="sell-button" onClick={() => navigate("/SellButton")}>
          Sell <FaPlus />
        </button>
        <button
          className="profile-btn"
          onClick={() => {
            if (user && user._id) {
              setShowSidebar(true);
            } else {
              console.error("User not found or user ID is undefined");
            }
          }}
        >
          <FaUserCircle className="user-icon" />
        </button>
      </div>

      {showSidebar && (
        <UserSidebar
          user={user}
          onClose={() => setShowSidebar(false)}
          onLogout={handleLogout}
        />
      )}

      {loading ? (
        <p className="loading">Loading products...</p>
      ) : (
        <div className="row">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <p className="no-products">No products found</p>
          )}
        </div>
      )}

      <footer>
        <div className="footer-bottom">&copy; 2025 HostelHub | All Rights Reserved</div>
      </footer>
    </>
  );
};

export default ProductList;
