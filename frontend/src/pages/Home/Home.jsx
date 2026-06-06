import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BannerSlider from "../../components/Banner/BannerSlider";
import CategorySection from "../../components/CategorySection/CategoryCard";
import ProductCard from "../../components/ProductCard/ProductCard";
import { getBanners } from "../../services/bannerService";
import { getCategories } from "../../services/categoryService";
import { getProducts } from "../../services/productService";
import "./Home.css";

function Home() {
    const [banners, setBanners] = useState([]);
    const [categories, setCategories] = useState([]);
    const [trending, setTrending] = useState([]);
    const [all, setAll] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [b, c, p, a] = await Promise.all([
                    getBanners(),
                    getCategories(),
                    getProducts({ isTrending: true }),
                    getProducts(),
                ]);
                setBanners(b);
                setCategories(c);
                setTrending(p);
                setAll(a);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
    }, []);

    if (loading) return (
        <div className="loader">
            <div className="spinner"></div>
        </div>
    );

    return (
        <div className="home">
            <div className="container">

                {/* Banner Slider */}
                <BannerSlider banners={banners} />

                {/* Category Section */}
                {categories.length > 0 && (
                    <CategorySection categories={categories} />
                )}

                {/* Trending Products */}
                <section className="products-section">
                    <div className="section-header">
                        <h2>Trending Products</h2>
                        <Link to="/products" className="view-all">View All →</Link>
                    </div>
                    {trending.length > 0 ? (
                        <div className="products-grid">
                            {trending.slice(0, 8).map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="products-grid">
                            {all.slice(0, 8).map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </section>

                {/* Why Shop With Us */}
                <section className="why-us">
                    <h2>Why Shop With Us</h2>
                    <div className="why-grid">
                        {[
                            { icon: "🔒", title: "Secure Shopping", desc: "Safe and encrypted payment gateways" },
                            { icon: "🚚", title: "Fast Delivery", desc: "Shop with live order tracking" },
                            { icon: "↩️", title: "Easy Returns", desc: "Hassle-free return and refund process" },
                            { icon: "💬", title: "24/7 Support", desc: "Dedicated customer assistance anytime" },
                            { icon: "💰", title: "Affordable Pricing", desc: "Competitive prices and daily offers" },
                        ].map((item) => (
                            <div className="why-card" key={item.title}>
                                <span className="why-icon">{item.icon}</span>
                                <h4>{item.title}</h4>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA Banner */}
                <section className="cta-banner">
                    <div className="cta-content">
                        <h2>Everything You Need in One Place</h2>
                        <p>From groceries and fashion to electronics and home essentials</p>
                        <Link to="/products" className="cta-btn">Explore Collection</Link>
                    </div>
                </section>

            </div>
        </div>
    );
}

export default Home;