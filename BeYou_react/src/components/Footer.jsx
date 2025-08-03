import React from 'react';
import '../index.css';

function Footer() {
  return (
    <footer>
  <div className="footer-top">
  {/* Newsletter */}
  <div className="footer-section newsletter-section">
    <p>Subscribe Our Newsletter</p>
    <div className="newsletter-input">
      <input type="email" placeholder="Your email" />
      <button>✓</button>
    </div>

    {/* Social Media Icons */}
   
  <div className="social-icons">
  <a href="#"><i className="fab fa-facebook-f"></i></a>
  <a href="#"><i className="fab fa-instagram"></i></a>
  <a href="#"><i className="fab fa-twitter"></i></a>
  <a href="#"><i className="fab fa-linkedin-in"></i></a>
</div>
    
  </div>

  {/* Direct Links */}
  <div className="footer-section">
    <h3>Direct Links</h3>
    <ul>
      <li>Home</li>
      <li>Shop</li>
      <li>Offers</li>
      <li>New Arrivals</li>
      <li>Contact Us</li>
    </ul>
  </div>

  {/* Category */}
  <div className="footer-section">
    <h3>Category</h3>
    <ul>
      <li>T-shirt</li>
      <li>Jeans</li>
      <li>Accessories</li>
      <li>Skin Care</li>
      <li>Grooming</li>
    </ul>
  </div>

  {/* Help Section */}
  <div className="footer-section">
    <h3>Help</h3>
    <ul>
      <li>Customer Service</li>
      <li>My H&M</li>
      <li>Find a Store</li>
      <li>Legal & Privacy</li>
      <li>Contact</li>
      <li>Secure Shopping</li>
      <li>Cookie Notice</li>
      <li>Cookie Settings</li>
    </ul>
  </div>
</div>


  <div className="footer-bottom">
    <p>Copyright © 2024 BeYou | Designed by <span style={{ color: '#00ff66' }}>Rushikesh Dhanawade</span></p>
    <div>
      <a href="#">Privacy Policy</a> |
      <a href="#"> Terms of Use</a> |
      <a href="#"> Cookies Policy</a>
    </div>
  </div>
</footer>
  );
}

export default Footer;