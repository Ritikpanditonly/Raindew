import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../services/productService";
import { useCart } from "../../context/CartContext";
import { toast } from "react-toastify";
import "./ProductDetail.css";

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [selectedImg, setSelectedImg] = useState(0);
    const [selectedSize, setSelectedSize] = useState("");
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await getProductById(id);
                setProduct(data);
                if (data.sizes?.length) setSelectedSize(data.sizes[0]);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [id]);

    if (loading) return <div className="loader">Loading...</div>;
    if (!product) return <div className="loader">Product not found.</div>;

    const handleAddToCart = () => {
        addToCart({ ...product, selectedSize });
        toast.success("Added to cart!");
    };

    return (
        <div className="product-detail">
            <div className="container detail-inner">
                {/* Images */}
                <div className="detail-images">
                    <div className="thumbnails">
                        {product.images?.map((img, i) => (
                            <img
                                key={i}
                                src={`http://localhost:5000${img}`}
                                alt={product.name}
                                className={selectedImg === i ? "active" : ""}
                                onClick={() => setSelectedImg(i)}
                            />
                        ))}
                    </div>
                    <div className="main-image">
                        {product.images?.[selectedImg] && (
                            <img
                                src={`http://localhost:5000${product.images[selectedImg]}`}
                                alt={product.name}
                            />
                        )}
                    </div>
                </div>

                {/* Info */}
                <div className="detail-info">
                    <h1>{product.name}</h1>

                    <div className="rating-row">
                        <span className="rating-badge">
                            ⭐ {product.rating || 4.3}
                        </span>
                        <span className="reviews">({product.reviews || 250} reviews)</span>
                    </div>

                    {/* Price */}
                    <div className="price-row">
                        <span className="detail-price">₹{product.price}</span>
                        {product.originalPrice > 0 && (
                            <>
                                <span className="detail-original">₹{product.originalPrice}</span>
                                <span className="detail-discount">
                                    {product.discount}% OFF
                                </span>
                            </>
                        )}
                    </div>

                    {/* Sizes */}
                    {product.sizes?.length > 0 && (
                        <div className="options-section">
                            <p className="option-label">Select Size</p>
                            <div className="size-options">
                                {product.sizes.map((s) => (
                                    <button key={s}
                                        className={`size-btn ${selectedSize === s ? "active" : ""}`}
                                        onClick={() => setSelectedSize(s)}>
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {product.description && (
                        <div className="description">
                            <h3>Product Details</h3>
                            <p>{product.description}</p>
                        </div>
                    )}

                    {/* Delivery info */}
                    <div className="delivery-info">
                        <div className="delivery-item">🚚 <span>Free Delivery</span></div>
                        <div className="delivery-item">↩️ <span>7 Day Returns</span></div>
                        <div className="delivery-item">💳 <span>Cash on Delivery</span></div>
                    </div>

                    {/* Buttons */}
                    <div className="action-btns">
                        <button className="btn-cart" onClick={handleAddToCart}>
                            🛒 Add to Cart
                        </button>
                        <button className="btn-buy">
                            Buy Now ₹{product.price}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;