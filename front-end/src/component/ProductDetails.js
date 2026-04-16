import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../api/api";
import "../css/ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch product details when the component mounts
  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const data = await fetchProductById(id);
        console.log("Fetched Product Data:", data);
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
      setLoading(false);
    };

    loadProduct();
  }, [id]);

  // Handle loading state
  if (loading) return <p>Loading product details...</p>;

  // Handle case when product is not found
  if (!product)
    return (
      <p style={{ color: "red" }}>Product not found. Please check the ID.</p>
    );

  // Fallback image URL in case product image is missing
  const imageUrl =
    product.images && product.images.length > 0
      ? `http://localhost:5000${product.images[0]}`
      : "/fallback.jpg";

  // WhatsApp link for contacting the seller
  const whatsappLink = product.contact
    ? `https://wa.me/${product.contact}?text=Hi,%20I%20am%20interested%20in%20your%20${product.brand}%20${product.model}.`
    : "#";

  // Add product to local storage (cart)
  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const productExists = cart.some((item) => item._id === product._id);

    if (!productExists) {
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Product added to cart!");
    } else {
      alert("Product is already in the cart!");
    }
  };

  // Render table rows dynamically for product attributes
  const renderTableRow = (label, value) => {
    if (!value) return null;
    return (
      <tr>
        <td><strong>{label}</strong></td>
        <td>{value}</td>
      </tr>
    );
  };

  // Handle Buy Now functionality
  const handleBuyNow = () => {
    localStorage.removeItem("checkoutCart"); // Cart data ko clear kar diya
    localStorage.setItem("selectedProduct", JSON.stringify(product)); // Single product ko save kiya
    navigate("/checkout"); // Checkout page par le gaya
  };
  
  



  return (
    <div className="background">
      <div className="product-details">
        <img
          src={imageUrl}
          alt={product.brand || "Product"}
          className="product-image"
          onError={(e) => (e.target.src = "/default-image.jpg")}
        />
        <h2>{product.brand} {product.model}</h2>
        <p className="price">Price: ₹{product.price}</p>

        <table className="product-table">
          <tbody>
            {product.collectionName === "bikes" && (
              <>
                {renderTableRow("Condition", product.condition)}
                {renderTableRow("Hostel Name", product.hostelName)}
                {renderTableRow("Engine Capacity", product.engineCapacity)}
                {renderTableRow("Mileage", product.mileage)}
                {renderTableRow("Purchase Year", product.year)}
                {renderTableRow("Insurance", product.insurance)}
                {renderTableRow("Registration Number", product.registrationNumber)}
              </>
            )}

            {product.collectionName === "cycles" && (
              <>
                {renderTableRow("Type", product.type)}
                {renderTableRow("Condition", product.condition)}
                {renderTableRow("Hostel Name", product.hostelName)}
              </>
            )}

            {product.collectionName === "laptops" && (
              <>
                {renderTableRow("Condition", product.condition)}
                {renderTableRow("Processor", product.processor)}
                {renderTableRow("RAM", product.ram)}
                {renderTableRow("Storage", product.storage)}
                {renderTableRow("Graphics Card", product.graphicsCard)}
                {renderTableRow("Battery Health", product.batteryHealth)}
                {renderTableRow("Operating System", product.operatingSystem)}
                {renderTableRow("Warranty", product.warranty)}
                {renderTableRow("Purchase Date", new Date(product.purchaseDate).toDateString())}
                {renderTableRow("Bill Available", product.billAvailable)}
                {renderTableRow("Charger Included", product.chargerIncluded)}
                {renderTableRow("Hostel Name", product.hostelName)}
              </>
            )}

            {(product.collectionName === "phones" || product.collectionName === "gadgets") && (
              <>
                {renderTableRow("Storage", product.storage)}
                {renderTableRow("Battery Health", product.batteryHealth)}
                {renderTableRow("Screen Condition", product.screenCondition)}
                {renderTableRow("Accessories", product.accessories?.join(", "))} 
                {renderTableRow("Warranty", product.warranty)}
                {renderTableRow("Negotiable", product.negotiable)}
                {renderTableRow("Reason for Selling", product.reason)}
              </>
            )}

            {renderTableRow("Description", product.description)}
          </tbody>
        </table>

        <div className="button-container">
          <button className="buy-btn" onClick={handleBuyNow}>Buy Now</button>
          <button className="cart-btn" onClick={addToCart}>🛒</button>
          {product.contact && (
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <button className="chat-btn">Chat</button>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;








/*
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../api/api";
import "../css/ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      const data = await fetchProductById(id);
      console.log("Fetched Product Data:", data);
      setProduct(data);
      setLoading(false);
    };

    loadProduct();
  }, [id]);

  if (loading) return <p>Loading product details...</p>;
  if (!product)
    return (
      <p style={{ color: "red" }}>Product not found. Please check the ID.</p>
    );

  const imageUrl =
    product.images && product.images.length > 0
      ? `http://localhost:5000${product.images[0]}`
      : "/fallback.jpg";

  const whatsappLink = product.contact
    ? `https://wa.me/${product.contact}?text=Hi,%20I%20am%20interested%20in%20your%20${product.brand}%20${product.model}.`
    : "#";

  const handleBuyNow = () => {
    navigate(`/checkout/${id}`);
  };

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const productExists = cart.some((item) => item._id === product._id);

    if (!productExists) {
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Product added to cart!");
    } else {
      alert("Product is already in the cart!");
    }
  };

  const renderTableRow = (label, value) => {
    if (!value) return null;
    return (
      <tr>
        <td>
          <strong>{label}</strong>
        </td>
        <td>{value}</td>
      </tr>
    );
  };

  return (
    <div className="background">
      <div className="product-details">
        <img
          src={imageUrl}
          alt={product.brand || "Product"}
          className="product-image"
          onError={(e) => (e.target.src = "/default-image.jpg")}
        />
        <h2>
          {product.brand} {product.model}
        </h2>
        <p className="price">Price: ₹{product.price}</p>

        <table className="product-table">
          <tbody>
            {product.collectionName === "bikes" && (
              <>
                {renderTableRow("Condition", product.condition)}
                {renderTableRow("Hostel Name", product.hostelName)}
                {renderTableRow("Engine Capacity", product.engineCapacity)}
                {renderTableRow("Mileage", product.mileage)}
                {renderTableRow("Purchase Year", product.year)}
                {renderTableRow("Insurance", product.insurance)}
                {renderTableRow(
                  "Registration Number",
                  product.registrationNumber
                )}
              </>
            )}

            {product.collectionName === "cycles" && (
              <>
                {renderTableRow("Type", product.type)}
                {renderTableRow("Condition", product.condition)}
                {renderTableRow("Hostel Name", product.hostelName)}
              </>
            )}

            {product.collectionName === "laptops" && (
              <>
                {renderTableRow("Condition", product.condition)}
                {renderTableRow("Processor", product.processor)}
                {renderTableRow("RAM", product.ram)}
                {renderTableRow("Storage", product.storage)}
                {renderTableRow("Graphics Card", product.graphicsCard)}
                {renderTableRow("Battery Health", product.batteryHealth)}
                {renderTableRow("Operating System", product.operatingSystem)}
                {renderTableRow("Warranty", product.warranty)}
                {renderTableRow(
                  "Purchase Date",
                  new Date(product.purchaseDate).toDateString()
                )}
                {renderTableRow("Bill Available", product.billAvailable)}
                {renderTableRow("Charger Included", product.chargerIncluded)}
                {renderTableRow("Hostel Name", product.hostelName)}
              </>
            )}

            {product.collectionName === "phones" && (
              <>
                {renderTableRow("Storage", product.storage)}
                {renderTableRow("Battery Health", product.batteryHealth)}
                {renderTableRow("Screen Condition", product.screenCondition)}
                {renderTableRow("Accessories", product.accessories?.join(", "))}
                {renderTableRow("Warranty", product.warranty)}
                {renderTableRow("Negotiable", product.negotiable)}
                {renderTableRow("Reason for Selling", product.reason)}
              </>
            )}

            {product.collectionName === "gadgets" && (
              <>
                {renderTableRow("Storage", product.storage)}
                {renderTableRow("Battery Health", product.batteryHealth)}
                {renderTableRow("Screen Condition", product.screenCondition)}
                {renderTableRow("Accessories", product.accessories?.join(", "))}
                {renderTableRow("Warranty", product.warranty)}
                {renderTableRow("Negotiable", product.negotiable)}
                {renderTableRow("Reason for Selling", product.reason)}
              </>
            )}

            {renderTableRow("Description", product.description)}
          </tbody>
        </table>

        <div className="button-container">
          <button className="buy-btn" onClick={handleBuyNow}>
            Buy Now
          </button>
          <button className="cart-btn" onClick={addToCart}>
            🛒
          </button>
          {product.contact && (
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <button className="chat-btn">Chat</button>
            </a>
          )}
        </div>
      </div>
      <div className="product-img">
            
      </div>
    </div>
  );
};

export default ProductDetails;
*/
