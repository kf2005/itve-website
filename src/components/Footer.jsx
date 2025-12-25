import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: About */}
        <div className="footer-column">
          <h2>ITVE</h2>
          <p>Empowering individuals through technical and vocational education.</p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Service</a></li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="footer-column">
          <h3>Contact Us</h3>
          <p>Email: info@itve.edu</p>
          <p>Phone: +1 (234) 567-8900</p>
          <p>Address: 123 Education Lane, Karachi, Pakistan 12345</p>
        </div>

        {/* Column 4: Newsletter */}
        <div className="footer-column">
          <h3>Newsletter</h3>
          <p>Stay updated with our latest courses and news.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        © 2025 Institute of Technical & Vocational Education (ITVE). All rights reserved.
      </div>
    </footer>
  );
}
