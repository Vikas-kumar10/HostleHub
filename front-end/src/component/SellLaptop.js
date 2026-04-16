import React, { useState } from "react";
import axios from "axios";
import "../css/SellLaptop.css";

const SellLaptop = () => {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    price: "",
    condition: "",
    hostelName: "",
    contact: "",
    description: "",
    processor: "",
    ram: "",
    storage: "",
    graphicsCard: "",
    batteryHealth: "",
    operatingSystem: "",
    warranty: "",
    purchaseDate: "",
    billAvailable: "",
    chargerIncluded: "",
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
      const response = await axios.post("http://localhost:5000/api/laptop/selllaptop", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(response.data.message);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit form");
    }
  };

  return (
    <div className="laptop">
      <h2>Sell Your Laptop</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Brand:</label>
        <select name="brand" value={formData.brand} onChange={handleChange} required>
          <option value="">Select Brand</option>
          <option value="Dell">Dell</option>
          <option value="HP">HP</option>
          <option value="Lenovo">Lenovo</option>
          <option value="Apple">Apple</option>
          <option value="Asus">Asus</option>
        </select>

        <label>Model:</label>
        <input type="text" name="model" value={formData.model} onChange={handleChange} required />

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

        {/* Laptop Specifications */}
        <h3>Laptop Specifications</h3>

        <label>Processor:</label>
        <select name="processor" value={formData.processor} onChange={handleChange}>
          <option value="">Select Processor</option>
          <option value="Intel i3">Intel i3</option>
          <option value="Intel i5">Intel i5</option>
          <option value="Intel i7">Intel i7</option>
          <option value="Ryzen 5">Ryzen 5</option>
          <option value="Ryzen 7">Ryzen 7</option>
          <option value="Apple M1">Apple M1</option>
        </select>

        <label>RAM:</label>
        <select name="ram" value={formData.ram} onChange={handleChange}>
          <option value="">Select RAM</option>
          <option value="4GB">4GB</option>
          <option value="8GB">8GB</option>
          <option value="16GB">16GB</option>
          <option value="32GB">32GB</option>
        </select>

        <label>Storage:</label>
        <select name="storage" value={formData.storage} onChange={handleChange}>
          <option value="">Select Storage</option>
          <option value="HDD 500GB">HDD 500GB</option>
          <option value="HDD 1TB">HDD 1TB</option>
          <option value="SSD 256GB">SSD 256GB</option>
          <option value="SSD 512GB">SSD 512GB</option>
          <option value="SSD 1TB">SSD 1TB</option>
        </select>

        <label>Graphics Card:</label>
        <select name="graphicsCard" value={formData.graphicsCard} onChange={handleChange}>
          <option value="">Select Graphics Card</option>
          <option value="Integrated">Integrated</option>
          <option value="Dedicated">Dedicated</option>
        </select>

        <label>Battery Health:</label>
        <select name="batteryHealth" value={formData.batteryHealth} onChange={handleChange}>
          <option value="">Select Battery Health</option>
          <option value="Excellent">Excellent</option>
          <option value="Good">Good</option>
          <option value="Average">Average</option>
          <option value="Poor">Poor</option>
        </select>

        <label>Operating System:</label>
        <select name="operatingSystem" value={formData.operatingSystem} onChange={handleChange}>
          <option value="">Select OS</option>
          <option value="Windows">Windows</option>
          <option value="macOS">macOS</option>
          <option value="Linux">Linux</option>
          <option value="No OS">No OS</option>
        </select>

        {/* Additional Features */}
        <h3>Additional Features</h3>

        <label>Warranty Available?</label>
        <select name="warranty" value={formData.warranty} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <label>Purchase Date:</label>
        <input type="date" name="purchaseDate" value={formData.purchaseDate} onChange={handleChange} />

        <label>Original Bill Available?</label>
        <select name="billAvailable" value={formData.billAvailable} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <label>Charger Included?</label>
        <select name="chargerIncluded" value={formData.chargerIncluded} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <label>Upload Images:</label>
        <input type="file" name="images" multiple onChange={handleImageChange} required />

        {imagePreviews.map((src, index) => (
          <img key={index} src={src} alt={`Preview ${index}`} width="100" />
        ))}

        <button type="submit">Sell Laptop</button>
      </form>
    </div>
  );
};

export default SellLaptop;
