import "./Navbar.css";

function Navbar() {
    return (
        <div className="navbar">
            <h3 className="navbar-title">Admin Dashboard</h3>
            <div className="navbar-right">
                <span className="admin-badge">👤 Admin</span>
            </div>
        </div>
    );
}

export default Navbar;