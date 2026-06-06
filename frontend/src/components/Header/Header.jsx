import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Header.css";

function Header() {
    const { cartCount } = useCart();
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim()) {
            navigate(`/products?search=${search}`);
        }
    };

    return (
        <header className="header">
            {/* Top bar */}
            <div className="header-top">
                <div className="container header-top-inner">

                    {/* Logo */}
                    <Link to="/" className="logo">
                        <img
                            src="/assets/logo/raindew-logo.png"
                            alt="Raindew"
                        />
                        <div className="logo-text">
                            <span className="logo-name">RAIN<span>DEW</span></span>
                            <small>FAMILY CENTERS AND PHARMACY</small>
                        </div>
                    </Link>

                    {/* Search */}
                    <form className="search-bar" onSubmit={handleSearch}>
                        <input
                            type="text"
                            placeholder="Search for Products, Brands and More"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button type="submit">🔍</button>
                    </form>

                    {/* Right icons */}
                    <div className="header-right">
                        <Link to="/products" className="nav-link">Products</Link>
                        <div className="cart-icon">
                            <Link to="/products">🛒 Cart</Link>
                            {cartCount > 0 && (
                                <span className="cart-badge">{cartCount}</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Category Nav */}
            <div className="header-nav">
                <div className="container nav-inner">
                    {["Grocery & Essentials", "Fashion & Clothing",
                        "Electronics & Gadgets", "Beauty & Personal Care",
                        "Home & Kitchen", "Kids & Baby Products",
                        "Sports & Fitness", "Footwear & Accessories"
                    ].map((cat) => (
                        <Link key={cat} to="/products" className="nav-cat">
                            {cat}
                        </Link>
                    ))}
                </div>
            </div>
        </header>
    );
}

export default Header;