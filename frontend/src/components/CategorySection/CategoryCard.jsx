import { Link } from "react-router-dom";
import "./CategoryCard.css";

function CategorySection({ categories }) {
    return (
        <section className="category-section">
            <div className="cat-header">
                <span>Grocery</span>
                <button className="cat-view-all">▶</button>
            </div>
            <div className="category-grid">
                {categories?.map((cat) => (
                    <Link
                        to={`/products?category=${cat._id}`}
                        key={cat._id}
                        className="category-card"
                    >
                        <div className="cat-img-wrap">
                            <img
                                src={cat.image
                                    ? `http://localhost:5000${cat.image}`
                                    : "/assets/categories/placeholder.png"}
                                alt={cat.name}
                            />
                        </div>
                        <div className="cat-label">
                            <p>{cat.name}</p>
                            <span>›</span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default CategorySection;