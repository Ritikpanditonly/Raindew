import { useEffect, useState } from "react";
import API from "../../utils/axios";
import { toast } from "react-toastify";

function Categories() {
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({ name: "" });
    const [image, setImage] = useState(null);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchCategories = async () => {
        const res = await API.get("/categories");
        setCategories(res.data.data);
    };

    useEffect(() => { fetchCategories(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const fd = new FormData();
            fd.append("name", form.name);
            if (image) fd.append("image", image);

            if (editId) {
                await API.put(`/categories/${editId}`, fd);
                toast.success("Category updated!");
            } else {
                await API.post("/categories", fd);
                toast.success("Category added!");
            }
            setForm({ name: "" });
            setImage(null);
            setEditId(null);
            fetchCategories();
        } catch (err) {
            toast.error(err.response?.data?.message || "Error!");
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this category?")) return;
        try {
            await API.delete(`/categories/${id}`);
            toast.success("Deleted!");
            fetchCategories();
        } catch {
            toast.error("Delete failed!");
        }
    };

    return (
        <div className="crud-page">
            <h2 className="page-title">Category Management</h2>
            <div className="form-card">
                <h3>{editId ? "Edit Category" : "Add Category"}</h3>
                <form onSubmit={handleSubmit} className="crud-form">
                    <input type="text" placeholder="Category Name" required
                        value={form.name}
                        onChange={(e) => setForm({ name: e.target.value })}
                    />
                    <input type="file" accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                    />
                    <div className="form-btns">
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? "Saving..." : editId ? "Update" : "Add Category"}
                        </button>
                        {editId && (
                            <button type="button" className="btn-secondary"
                                onClick={() => { setEditId(null); setForm({ name: "" }); }}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="table-card">
                <table className="crud-table">
                    <thead>
                        <tr><th>Image</th><th>Name</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {categories.map((c) => (
                            <tr key={c._id}>
                                <td>
                                    {c.image && (
                                        <img src={`http://localhost:5000${c.image}`}
                                            alt={c.name} className="table-img" />
                                    )}
                                </td>
                                <td>{c.name}</td>
                                <td>
                                    <button className="btn-edit"
                                        onClick={() => { setEditId(c._id); setForm({ name: c.name }); }}>
                                        Edit
                                    </button>
                                    <button className="btn-delete"
                                        onClick={() => handleDelete(c._id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Categories;