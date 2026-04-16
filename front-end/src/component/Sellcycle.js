import React, { useState } from "react";
import axios from "axios";
import "../css/SellCycle.css";

const SellCycle = () => {
  const [formData, setFormData] = useState({
    type: "",
    brand: "",
    price: "",
    condition: "",
    hostelName: "",
    contact: "",
    description: "",
  });

  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
      formDataToSend.append(key, formData[key]);
    });

    images.forEach((image) => {
      formDataToSend.append("images", image);
    });

    try {
      const response = await axios.post("http://localhost:5000/api/cycles/sellcycle", formDataToSend,
        /* {
        headers: { "Content-Type": "multipart/form-data" },
      }*/
        );
      alert(response.data.message);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit form");
    }
  };

  return (
    <div className="cycle">
      <h2>Sell Your Cycle</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Type:</label>
        <select name="type" value={formData.type} onChange={handleChange} required>
          <option value="">Select Type</option>
          <option value="Gear">Gear</option>
          <option value="Non-Gear">Non-Gear</option>
        </select>

        <label>Brand:</label>
        <input type="text" name="brand" value={formData.brand} onChange={handleChange} required />

        <label>Price (₹):</label>
        <input type="number" name="price" value={formData.price} onChange={handleChange} required />

        <label>Condition:</label>
        <select name="condition" value={formData.condition} onChange={handleChange} required>
          <option value="">Select Condition</option>
          <option value="New">New</option>
          <option value="Like New">Like New</option>
          <option value="Good">Good</option>
          <option value="Used">Used</option>
          <option value="Repair Needed">Repair Needed</option>
        </select>

        <label>Hostel Name:</label>
        <input type="text" name="hostelName" value={formData.hostelName} onChange={handleChange} required />

        <label>Contact Details:</label>
        <input type="text" name="contact" value={formData.contact} onChange={handleChange} required />

        <label>Description:</label>
        <textarea name="description" value={formData.description} onChange={handleChange} required></textarea>

        <label>Upload Images:</label>
        <input type="file" name="images" multiple onChange={handleImageChange} required />

        {imagePreviews.map((src, index) => (
          <img key={index} src={src} alt={`Preview ${index}`} width="100" />
        ))}

        <button type="submit" className="cycle-btn">Sell Now</button>
      </form>
    </div>
  );
};

export default SellCycle;
