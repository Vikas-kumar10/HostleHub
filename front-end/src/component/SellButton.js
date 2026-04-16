import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/SellButton.css"; // Ensure this CSS file exists

const SellButton = () => {
  const navigate = useNavigate();

  // Function to handle navigation
  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="image">
      <div id="category-selection">
        <h2>Select an Item to Sell</h2>
        <div id="category-list">
          <button onClick={() => handleNavigation("/SellBike")}>
            <i className="fa-solid fa-motorcycle"></i> Bike
          </button>
          <button onClick={() => handleNavigation("/CycleSellForm")}>
            <i className="fa-solid fa-bicycle"></i> Cycle
          </button>
          <button onClick={() => handleNavigation("/SellPhone")}>
            <i className="fa-solid fa-mobile-screen"></i> Phone
          </button>
          <button onClick={() => handleNavigation("/SellLaptop")}>
            <i className="fa-solid fa-laptop"></i> Laptop
          </button>
          {/* <button onClick={() => handleNavigation("/Selling_form/bucket")}>
            <i className="fa-solid fa-bucket"></i> Bucket
          </button> */}
          <button onClick={() => handleNavigation("/SellGadget")}>
            <i className="fa-solid fa-book"></i> Gadget
          </button>
          <button onClick={() => handleNavigation("/Selling_form/other")}>
            Other
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellButton;
