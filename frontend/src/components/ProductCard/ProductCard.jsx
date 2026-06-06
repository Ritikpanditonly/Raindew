import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { toast } from "react-toastify";
import "./ProductCard.css";

function ProductCard({ product }) {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        toast.success("Added to cart!");
    };

    return (
        <Link to={`/product/${product._id}`} className="product-card">
            <div className="product-img-wrap">
                {product.discount > 0 && (
                    <span className="discount-badge">{product.discount}% OFF</span>
                )}
                <button className="wishlist-btn" onClick={(e) => e.preventDefault()}>♡</button>
                <img
                    src={product.images?.[0]
                        ? `http://localhost:5000${product.images[0]}`
                        : "/assets/products/placeholder.png"}
                    alt={product.name}
                />
            </div>
            <div className="product-info">
                <p className="product-name">{product.name}</p>
                {product.description && (
                    <p className="product-desc">{product.description}</p>
                )}
                <div className="product-rating">
                    <span className="rating-badge">⭐ {product.rating || 4.3}</span>
                    <span>({product.reviews || 250})</span>
                </div>
                <div className="product-price">
                    <span className="price">₹{product.price}</span>
                    {product.originalPrice > 0 && (
                        <span className="original">₹{product.originalPrice}</span>
                    )}
                </div>
                {product.sizes?.length > 0 && (
                    <p className="product-sizes">Sizes: {product.sizes.join(" to ")}</p>
                )}
                <button className="add-cart-btn" onClick={handleAddToCart}>
                    🛒 Add to Cart
                </button>
            </div>
        </Link>
    );
}

export default ProductCard;