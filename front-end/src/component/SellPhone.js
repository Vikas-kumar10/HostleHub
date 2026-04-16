import React, { useState } from "react";
import axios from "axios";
import "../css/SellPhone.css";

const SellPhone = () => {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    price: "",
    condition: "",
    hostelName: "",
    contact: "",
    description: "",
    storage: "",
    batteryHealth: "",
    screenCondition: "",
    accessories: [],
    warranty: "",
    negotiable: "",
    reason: "",
    purchaseDate: "",
  });

  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let newAccessories = [...formData.accessories];
      if (checked) {
        newAccessories.push(value);
      } else {
        newAccessories = newAccessories.filter((item) => item !== value);
      }
      setFormData({ ...formData, accessories: newAccessories });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();

    Object.keys(formData).forEach((key) => {
      if (Array.isArray(formData[key])) {
        formData[key].forEach((item) => formDataToSend.append(key, item));
      } else {
        formDataToSend.append(key, formData[key]);
      }
    });

    images.forEach((image) => {
      formDataToSend.append("images", image);
    });

    try {
      const response = await axios.post(
        "http://localhost:5000/api/phones/sellphone",
        formDataToSend,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      alert(response.data.message);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit form");
    }
  };

  return (
    <div className="phone">
      <h2>Sell Your Phone</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Brand:</label>
        <input type="text" name="brand" value={formData.brand} onChange={handleChange} required />

        <label>Model:</label>
        <input type="text" name="model" value={formData.model} onChange={handleChange} required />

        <label>Price (₹):</label>
        <input type="number" name="price" value={formData.price} onChange={handleChange} required />

        <label>Condition:</label>
        <select name="condition" value={formData.condition} onChange={handleChange} required>
          <option value="">Select Condition</option>
          <option value="New">New</option>
          <option value="Like New">Like New</option>
          <option value="Used">Used</option>
          <option value="Repair Needed">Repair Needed</option>
        </select>

        <label>Storage Variant:</label>
        <select name="storage" value={formData.storage} onChange={handleChange} required>
          <option value="">Select Storage</option>
          <option value="64GB">64GB</option>
          <option value="128GB">128GB</option>
          <option value="256GB">256GB</option>
          <option value="512GB">512GB</option>
        </select>

        <label>Battery Health (%):</label>
        <input type="number" name="batteryHealth" value={formData.batteryHealth} onChange={handleChange} required />

        <label>Screen Condition:</label>
        <select name="screenCondition" value={formData.screenCondition} onChange={handleChange} required>
          <option value="">Select Condition</option>
          <option value="Scratch-free">Scratch-free</option>
          <option value="Minor Scratches">Minor Scratches</option>
          <option value="Cracked">Cracked</option>
        </select>

        <label>Accessories Included:</label>
        <div>
          <label>
            <input type="checkbox" name="accessories" value="Charger" onChange={handleChange} /> Charger
          </label>
          <label>
            <input type="checkbox" name="accessories" value="Earphones" onChange={handleChange} /> Earphones
          </label>
          <label>
            <input type="checkbox" name="accessories" value="Box" onChange={handleChange} /> Box
          </label>
        </div>

        <label>Warranty Available?</label>
        <select name="warranty" value={formData.warranty} onChange={handleChange} required>
          <option value="No">No</option>
          <option value="Yes">Yes</option>
        </select>

        <label>Negotiable Price?</label>
        <select name="negotiable" value={formData.negotiable} onChange={handleChange} required>
          <option value="No">No</option>
          <option value="Yes">Yes</option>
        </select>

        <label>Reason for Selling:</label>
        <input type="text" name="reason" value={formData.reason} onChange={handleChange} />

        <label>Purchase Date:</label>
        <input type="date" name="purchaseDate" value={formData.purchaseDate} onChange={handleChange} />

        <label>Hostel Name:</label>
        <input type="text" name="hostelName" value={formData.hostelName} onChange={handleChange} required />

        <label>Contact:</label>
        <input type="text" name="contact" value={formData.contact} onChange={handleChange} required />

        <label>Description:</label>
        <textarea name="description" value={formData.description} onChange={handleChange} required></textarea>

        <label>Upload Images:</label>
        <input type="file" name="images" multiple onChange={handleImageChange} required />

        {imagePreviews.map((src, index) => (
          <img key={index} src={src} alt={`Preview ${index}`} width="100" />
        ))}

        <button type="submit">Sell Phone</button>
      </form>
    </div>
  );
};

export default SellPhone;
