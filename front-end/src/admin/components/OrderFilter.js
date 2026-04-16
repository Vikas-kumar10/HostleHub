import React from "react";

const OrderFilter = ({ setFilter }) => {
  const onChange = (e) => {
    const { name, value } = e.target;
    setFilter((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <div className="filter-container mb-6">
      <label htmlFor="status" className="mr-2">Status:</label>
      <select name="status" onChange={onChange}>
        <option value="All">All</option>
        <option value="Pending">Pending</option>
        <option value="Shipped">Shipped</option>
        <option value="Delivered">Delivered</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <label htmlFor="paymentMethod" className="mr-2 ml-4">Payment Method:</label>
      <select name="paymentMethod" onChange={onChange}>
        <option value="All">All</option>
        <option value="Razorpay">Razorpay</option>
        <option value="PhonePe">PhonePe</option>
        <option value="COD">COD</option>
      </select>

      <label htmlFor="productType" className="mr-2 ml-4">Product Type:</label>
      <select name="productType" onChange={onChange}>
        <option value="All">All</option>
        <option value="Bike">Bike</option>
        <option value="Gadget">Gadget</option>
        <option value="Phone">Phone</option>
      </select>
    </div>
  );
};

export default OrderFilter;
