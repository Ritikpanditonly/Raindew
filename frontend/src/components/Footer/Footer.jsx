import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-brand">
                    <img src="/assets/logo/raindew-logo.png" alt="Raindew" />
                    <p>Your trusted family shopping center for quality products at great prices.</p>
                    <div className="social-links">
                        <a href="#">📘</a><a href="#">🐦</a>
                        <a href="#">📸</a><a href="#">▶️</a>
                    </div>
                </div>
                <div className="footer-col">
                    <h4>Quick Links</h4>
                    <Link to="/products">Products</Link>
                    <Link to="/products">Categories</Link>
                    <a href="#">About</a>
                    <a href="#">Contact Us</a>
                </div>
                <div className="footer-col">
                    <h4>Customer Service</h4>
                    <a href="#">My Account</a>
                    <a href="#">Order History</a>
                    <a href="#">Wishlist</a>
                    <a href="#">Help & Support</a>
                </div>
                <div className="footer-col">
                    <h4>Legal</h4>
                    <a href="#">Terms & Conditions</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Refund Policy</a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2026 Raindew Family Center. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;