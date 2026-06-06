import { useEffect, useState } from "react";
import API from "../../utils/axios";
import { toast } from "react-toastify";
//import "./Banners.css";

function Banners() {
    const [banners, setBanners] = useState([]);
    const [form, setForm] = useState({ title: "", link: "" });
    const [image, setImage] = useState(null);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchBanners = async () => {
        const res = await API.get("/banners");
        setBanners(res.data.data);
    };

    useEffect(() => { fetchBanners(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!editId && !image) return toast.error("Image required!");
        setLoading(true);
        try {
            const fd = new FormData();
            fd.append("title", form.title);
            fd.append("link", form.link);
            if (image) fd.append("image", image);

            if (editId) {
                await API.put(`/banners/${editId}`, fd);
                toast.success("Banner updated!");
            } else {
                await API.post("/banners", fd);
                toast.success("Banner added!");
            }
            setForm({ title: "", link: "" });
            setImage(null);
            setEditId(null);
            fetchBanners();
        } catch (err) {
            toast.error(err.response?.data?.message || "Error!");
        }
        setLoading(false);
    };

    const handleEdit = (banner) => {
        setEditId(banner._id);
        setForm({ title: banner.title, link: banner.link || "" });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this banner?")) return;
        try {
            await API.delete(`/banners/${id}`);
            toast.success("Banner deleted!");
            fetchBanners();
        } catch {
            toast.error("Delete failed!");
        }
    };

    return (
        <div className="crud-page">
            <h2 className="page-title">Banner Management</h2>

            {/* Form */}
            <div className="form-card">
                <h3>{editId ? "Edit Banner" : "Add Banner"}</h3>
                <form onSubmit={handleSubmit} className="crud-form">
                    <input
                        type="text" placeholder="Banner Title" required
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                    <input
                        type="text" placeholder="Link (optional)"
                        value={form.link}
                        onChange={(e) => setForm({ ...form, link: e.target.value })}
                    />
                    <input
                        type="file" accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                    />
                    <div className="form-btns">
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? "Saving..." : editId ? "Update" : "Add Banner"}
                        </button>
                        {editId && (
                            <button type="button" className="btn-secondary"
                                onClick={() => { setEditId(null); setForm({ title: "", link: "" }); }}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Table */}
            <div className="table-card">
                <table className="crud-table">
                    <thead>
                        <tr>
                            <th>Image</th><th>Title</th><th>Link</th><th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {banners.map((b) => (
                            <tr key={b._id}>
                                <td>
                                    <img src={`http://localhost:5000${b.image}`}
                                        alt={b.title} className="table-img" />
                                </td>
                                <td>{b.title}</td>
                                <td>{b.link || "-"}</td>
                                <td>
                                    <button className="btn-edit" onClick={() => handleEdit(b)}>Edit</button>
                                    <button className="btn-delete" onClick={() => handleDelete(b._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Banners;