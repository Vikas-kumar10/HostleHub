import React, { useState } from "react";
import axios from "axios";
import "../css/SellGadget.css";

const SellGadget = () => {
  const [formData, setFormData] = useState({
    category: "",
    brand: "",
    model: "",
    price: "",
    condition: "",
    accessories: [],
    warranty: "",
    negotiable: "",
    description: "",
    reason: "",
    hostelName: "",
    contact: "",
  });

  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      let updatedAccessories = [...formData.accessories];
      if (checked) {
        updatedAccessories.push(value);
      } else {
        updatedAccessories = updatedAccessories.filter((item) => item !== value);
      }
      setFormData({ ...formData, accessories: updatedAccessories });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length > 5) {
      alert("You can only upload up to 5 images.");
      return;
    }

    setImages(files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.category === "Phone" || formData.category === "Laptop") {
      alert("Phone and Laptop categories are not allowed.");
      return;
    }

    const formDataToSend = new FormData();
    Object.keys(formData).forEach((key) => {
      if (Array.isArray(formData[key])) {
        formData[key].forEach((item) => formDataToSend.append(key, item));
      } else {
        formDataToSend.append(key, formData[key]);
      }
    });

    images.forEach((img) => formDataToSend.append("images", img));

    try {
      const res = await axios.post("http://localhost:5000/api/gadgets/sellgadget", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(res.data.message || "Gadget submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to submit gadget");
    }
  };

  return (
    <div className="gadget">
      <h2>Sell Your Gadget</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Category:</label>
        <select name="category" value={formData.category} onChange={handleChange} required>
          <option value="">Select Category</option>
          <option value="Tablet">Tablet</option>
          <option value="Smartwatch">Smartwatch</option>
          <option value="Headphones">Headphones</option>
          <option value="Bluetooth Speaker">Bluetooth Speaker</option>
          <option value="Calculator">Calculator</option>
          <option value="Other">Other</option>
        </select>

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

        <label>Accessories Included:</label>
        <div>
          <label><input type="checkbox" value="Charger" onChange={handleChange} name="accessories" /> Charger</label>
          <label><input type="checkbox" value="Box" onChange={handleChange} name="accessories" /> Box</label>
          <label><input type="checkbox" value="Cover" onChange={handleChange} name="accessories" /> Cover</label>
          <label><input type="checkbox" value="Cable" onChange={handleChange} name="accessories" /> Cable</label>
        </div>

        <label>Warranty:</label>
        <select name="warranty" value={formData.warranty} onChange={handleChange} required>
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <label>Negotiable Price?</label>
        <select name="negotiable" value={formData.negotiable} onChange={handleChange} required>
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <label>Reason for Selling:</label>
        <input type="text" name="reason" value={formData.reason} onChange={handleChange} />

        <label>Hostel Name:</label>
        <input type="text" name="hostelName" value={formData.hostelName} onChange={handleChange} required />

        <label>Contact Number:</label>
        <input type="text" name="contact" value={formData.contact} onChange={handleChange} required />

        <label>Description:</label>
        <textarea name="description" value={formData.description} onChange={handleChange} required></textarea>

        <label>Upload Images (max 5):</label>
        <input type="file" name="images" multiple onChange={handleImageChange} accept="image/*" required />

        <div className="preview-container">
          {imagePreviews.map((src, i) => (
            <img key={i} src={src} alt={`preview-${i}`} className="image-preview" />
          ))}
        </div>

        <button type="submit">Sell Gadget</button>
      </form>
    </div>
  );
};

export default SellGadget;
