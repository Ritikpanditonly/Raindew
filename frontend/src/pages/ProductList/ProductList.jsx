import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../../components/ProductCard/ProductCard";
import { getProducts } from "../../services/productService";
import { getCategories } from "../../services/categoryService";
import "./ProductList.css";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState("popularity");
    const [selectedCat, setSelectedCat] = useState("");
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("search");
    const categoryId = searchParams.get("category");

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const params = {};
                if (categoryId) params.category = categoryId;
                if (searchQuery) params.search = searchQuery;

                const [p, c] = await Promise.all([
                    getProducts(params),
                    getCategories(),
                ]);
                setProducts(p);
                setFiltered(p);
                setCategories(c);
                setSelectedCat(categoryId || "");
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [categoryId, searchQuery]);

    const handleSort = (val) => {
        setSortBy(val);
        const sorted = [...filtered];
        if (val === "price-low") sorted.sort((a, b) => a.price - b.price);
        if (val === "price-high") sorted.sort((a, b) => b.price - a.price);
        if (val === "discount") sorted.sort((a, b) => b.discount - a.discount);
        setFiltered(sorted);
    };

    return (
        <div className="pl-page">
            <div className="container">
                {/* Breadcrumb */}
                <div className="breadcrumb">
                    <a href="/">Home</a> › <span>Products</span>
                </div>

                <div className="pl-inner">
                    {/* Sidebar */}
                    <aside className="pl-sidebar">
                        <div className="filter-box">
                            <h3>Filters</h3>

                            <div className="filter-section">
                                <h4>CATEGORY</h4>
                                <ul>
                                    <li
                                        className={!selectedCat ? "active" : ""}
                                        onClick={() => window.location.href = "/products"}
                                    >
                                        All Products
                                    </li>
                                    {categories.map((c) => (
                                        <li
                                            key={c._id}
                                            className={selectedCat === c._id ? "active" : ""}
                                            onClick={() =>
                                                window.location.href = `/products?category=${c._id}`
                                            }
                                        >
                                            {c.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="filter-section">
                                <h4>QUICK FILTERS</h4>
                                <div className="filter-tags">
                                    <span className="tag active">New Arrivals</span>
                                    <span className="tag">Best Sellers</span>
                                    <span className="tag">Same Day Delivery</span>
                                </div>
                            </div>

                            <div className="filter-section">
                                <h4>PRICE RANGE</h4>
                                <input type="range" min="0" max="50000"
                                    className="price-slider" />
                                <div className="price-inputs">
                                    <span>₹ 2,000</span>
                                    <span>₹ 50,000</span>
                                </div>
                            </div>

                            <div className="filter-section">
                                <h4>DISCOUNT</h4>
                                <div className="filter-tags">
                                    <span className="tag active">10% Off or more</span>
                                    <span className="tag">25% Off or more</span>
                                    <span className="tag">50% Off or more</span>
                                </div>
                            </div>

                            <button className="apply-filter-btn">Apply Filters</button>
                        </div>
                    </aside>

                    {/* Main */}
                    <div className="pl-main">
                        {/* Header */}
                        <div className="pl-header">
                            <p>Showing <b>{filtered.length}</b> Products</p>
                            <div className="sort-wrap">
                                <label>Sort By:</label>
                                <select value={sortBy}
                                    onChange={(e) => handleSort(e.target.value)}>
                                    <option value="popularity">Popularity</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="discount">Discount</option>
                                </select>
                            </div>
                        </div>

                        {/* Products Grid */}
                        {loading ? (
                            <div className="loader">Loading...</div>
                        ) : (
                            <div className="pl-grid">
                                {filtered.map((p) => (
                                    <ProductCard key={p._id} product={p} />
                                ))}
                                {filtered.length === 0 && (
                                    <p className="empty">No products found.</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductList;