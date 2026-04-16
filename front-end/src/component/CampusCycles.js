import React from "react";
import "../css/CampusCycles.css";
import { Link, useNavigate } from "react-router-dom";

const CampusCycles = () => {
  const navigate = useNavigate();

  // Navigation Handler
  const handleShopClick = () => navigate('/SignUp'); 
  const handleLearnMoreClick = () => navigate('/LoginForm'); 

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-logo">
          <h2>HostelHub</h2>
        </div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/categories">Categories</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <div className="nav-actions">
          <Link to="/SignUp" className="btn signup">Sign Up</Link>
          <Link to="/LoginForm" className="btn login">Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="main-content">
        {/* Container 1 */}
        <div className="container animate__animated animate__fadeInDownBig">
          <div className="content">
            <h2>Shop Essentials Right from Campus</h2>
            <p>Discover essential items without leaving your university campus. From bikes to buckets, everything you need is just a click away!</p>
            <div className="btn-group">
              <button onClick={handleShopClick}>Shop</button>
              <button onClick={handleLearnMoreClick}>Learn More</button>
            </div>
          </div>
          <div className="image-placeholder"></div>
        </div>

       
        {/* Container 4 */}
        <div className="container4">
          <div className="section1 animate__animated animate__bounceInLeft">
            <h2>Discover essential products for university hostelers Right here on campus</h2>
            <p>Explore our curated selection of must-have items tailored for hostel living. From bikes to buckets, we have everything you need at your fingertips.</p>
            <div className="class1">
              <div className="bikes">
                <h2>Bikes & Cycles</h2>
                <p>Ride in style with our affordable and durable bikes and cycles</p>
              </div>
              <div className="gadget">
                <h2>Gadgets & More</h2>
                <p>Find second-hand gadgets that fit your budget and lifestyle</p>
              </div>
            </div>
          </div>
          <div className="section2">
            <div className="picture"></div>
          </div>
        </div>

        {/* Container 5 */}
        <div className="container5">
          <div className="section4">
            <div className="picture"></div>
          </div>
          <div className="section3">
            <h2>Discover the Benefits of Our Platform</h2>
            <p>Save time and money with our on-campus delivery service. Enjoy hassle-free shopping for all your hostel essentials.</p>
            <div className="class2">
              <div className="time">
                <h2>Time-Saving</h2>
                <p>Quickly find and order what you need without leaving campus</p>
              </div>
              <div className="cost">
                <h2>Cost-Effective</h2>
                <p>Affordable prices mean you can save more while getting quality products.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">Back to top</div>
        <div className="footer-links">
          <ul>
            <p>Get to Know Us</p>
            <li><Link to="/about"><p>About HostelHub</p></Link></li>
            <p>Careers</p>
           
          </ul>
          <ul>
            <p>Connect with Us</p>
            <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><p>Facebook</p></a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><p>Twitter</p></a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><p>Instagram</p></a></li>
          </ul>
          <ul>
            <p>Make Money with Us</p>
            <p>Sell on HostelHub</p>
            <p>Advertise Your Products</p>
            
          </ul>
          <ul>
            <p>Let Us Help You</p>
            <p>Your Account</p>
            <p>Help</p>
            
          </ul>
        </div>
        <div className="footer-bottom">
          <p>© 2025, HostelHub, Inc. or its affiliates</p>
        </div>
      </footer>
    </div>
  );
};

export default CampusCycles;