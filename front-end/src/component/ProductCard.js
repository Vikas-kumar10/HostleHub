import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../css/ProductCard.css";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const [imageSrc, setImageSrc] = useState("/fallback.jpg");

  useEffect(() => {
    if (product.images?.length > 0) {
      let imagePath = product.images[0];

      // Ensure no duplicate "/uploads/"
      if (imagePath.startsWith("/uploads/")) {
        imagePath = imagePath.replace("/uploads/", "");
      }

      const imgURL = `http://localhost:5000/uploads/${imagePath}`;
      console.log("Final Image URL:", imgURL); // Debugging
      setImageSrc(imgURL);
    }
  }, [product]);

  return (
    <div className="card">
      <img
        src={imageSrc}
        alt={product.brand || "Product Image"}
        className="product-image"
        onError={(e) => {
          console.error("Image loading failed:", e.target.src);
          setImageSrc("/fallback.jpg"); // Ensure fallback image exists in public folder
        }}
      />

      <h3>
        {product.brand} {product.model}
      </h3>
      <p>₹{product.price}</p>
      <button
        className="buy-btn"
        onClick={() => navigate(`/product/${product._id}`)}
      >
        View Details
      </button>
    </div>
  );
};

export default ProductCard;
