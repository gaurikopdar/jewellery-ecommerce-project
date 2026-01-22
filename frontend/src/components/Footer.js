import { Facebook, Instagram, Twitter, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-section">
          <h2 className="footer-logo">Royal Jewels</h2>
          <p className="footer-text">
            Premium handcrafted jewellery designed with elegance and tradition.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/category/rings">Rings</Link>
            </li>
            <li>
              <Link to="/category/necklaces">Necklaces</Link>
            </li>
            <li>
              <Link to="/category/earrings">Earrings</Link>
            </li>
            <li>
              <Link to="/all-jewellery">All Jewellery</Link>
            </li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li>
              <Link to="/my-orders">My Orders</Link>
            </li>
            <li>
              <Link to="/wishlist">Wishlist</Link>
            </li>
            
          </ul>
        </div>

        {/* SOCIAL */}
        <div className="footer-section">
          <h4>Connect</h4>
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <Facebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <Instagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <Twitter />
            </a>
            <a href="mailto:support@royaljewels.com">
              <Mail />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Royal Jewels. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
