import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/banners", label: "Banners", icon: "🖼️" },
    { path: "/categories", label: "Categories", icon: "📁" },
    { path: "/products", label: "Products", icon: "📦" },
];

function Sidebar() {
    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <h2>🛒 Raindew</h2>
                <span>Admin Panel</span>
            </div>
            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? "active" : ""}`
                        }
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </div>
    );
}

export default Sidebar;