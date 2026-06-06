import { useEffect, useState } from "react";
import API from "../../utils/axios";
import "./Dashboard.css";

function Dashboard() {
    const [stats, setStats] = useState({
        banners: 0,
        categories: 0,
        products: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [b, c, p] = await Promise.all([
                    API.get("/banners"),
                    API.get("/categories"),
                    API.get("/products"),
                ]);
                setStats({
                    banners: b.data.data.length,
                    categories: c.data.data.length,
                    products: p.data.data.length,
                });
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        { label: "Total Banners", value: stats.banners, icon: "🖼️", color: "#4361ee" },
        { label: "Total Categories", value: stats.categories, icon: "📁", color: "#f72585" },
        { label: "Total Products", value: stats.products, icon: "📦", color: "#4cc9f0" },
    ];

    return (
        <div className="dashboard">
            <h2 className="page-title">Dashboard</h2>
            <div className="stats-grid">
                {cards.map((card) => (
                    <div className="stat-card" key={card.label}
                        style={{ borderTop: `4px solid ${card.color}` }}>
                        <div className="stat-icon">{card.icon}</div>
                        <div className="stat-info">
                            <h3>{card.value}</h3>
                            <p>{card.label}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Dashboard;