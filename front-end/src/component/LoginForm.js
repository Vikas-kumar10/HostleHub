import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../css/LoginForm.css";

function LoginForm() {
  const [formData, setFormData] = useState({ emailOrPhone: "", otp: "" });
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 📌 1️⃣ Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/send-otp", { emailOrPhone: formData.emailOrPhone });
      setOtpSent(true);
      setError("");
    } catch (error) {
      setError(error.response?.data?.error || "Failed to send OTP");
    }
  };

  // 📌 2️⃣ Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/verify-otp", formData);
      // Store user data in localStorage
      localStorage.setItem("userId", response.data.userId);
      localStorage.setItem("userEmailOrPhone", formData.emailOrPhone);
      navigate("/ProductList");
    } catch (error) {
      setError(error.response?.data?.error || "OTP verification failed");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}>
        <h2>Login with OTP</h2>

        <input
          type="text"
          name="emailOrPhone"
          placeholder="Enter Email or Phone"
          value={formData.emailOrPhone}
          onChange={handleChange}
          required
          disabled={otpSent}
        />

        {otpSent && (
          <input
            type="text"
            name="otp"
            placeholder="Enter OTP"
            value={formData.otp}
            onChange={handleChange}
            required
          />
        )}

        {error && <p className="error">{error}</p>}
        <button type="submit">{otpSent ? "Verify OTP" : "Send OTP"}</button>

        <p>Don't have an account? <Link to="/signup">Register here</Link></p>
      </form>
    </div>
  );
}

export default LoginForm;


