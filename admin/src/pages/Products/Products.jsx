import { useEffect, useState } from "react";
import API from "../../utils/axios";
import { toast } from "react-toastify";

function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [images, setImages] = useState([]);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: "", description: "", price: "",
        originalPrice: "", discount: "", category: "",
        sizes: "", colors: "", inStock: true, isTrending: false,
    });

    const fetchAll = async () => {
        const [p, c] = await Promise.all([
            API.get("/products"),
            API.get("/categories"),
        ]);
        setProducts(p.data.data);
        setCategories(c.data.data);
    };

    useEffect(() => { fetchAll(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const fd = new FormData();
            Object.entries(form).forEach(([k, v]) => fd.append(k, v));
            images.forEach((img) => fd.append("images", img));

            if (editId) {
                await API.put(`/products/${editId}`, fd);
                toast.success("Product updated!");
            } else {
                await API.post("/products", fd);
                toast.success("Product added!");
            }
            setForm({
                name: "", description: "", price: "",
                originalPrice: "", discount: "", category: "",
                sizes: "", colors: "", inStock: true, isTrending: false,
            });
            setImages([]);
            setEditId(null);
            fetchAll();
        } catch (err) {
            toast.error(err.response?.data?.message || "Error!");
        }
        setLoading(false);
    };

    const handleEdit = (p) => {
        setEditId(p._id);
        setForm({
            name: p.name, description: p.description,
            price: p.price, originalPrice: p.originalPrice,
            discount: p.discount, category: p.category?._id || "",
            sizes: p.sizes?.join(",") || "",
            colors: p.colors?.join(",") || "",
            inStock: p.inStock, isTrending: p.isTrending,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this product?")) return;
        try {
            await API.delete(`/products/${id}`);
            toast.success("Deleted!");
            fetchAll();
        } catch {
            toast.error("Delete failed!");
        }
    };

    return (
        <div className="crud-page">
            <h2 className="page-title">Product Management</h2>
            <div className="form-card">
                <h3>{editId ? "Edit Product" : "Add Product"}</h3>
                <form onSubmit={handleSubmit} className="crud-form">
                    <input type="text" placeholder="Product Name" required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <textarea placeholder="Description" rows={3}
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                    <div className="form-row">
                        <input type="number" placeholder="Price" required
                            value={form.price}
                            onChange={(e) => setForm({ ...form, price: e.target.value })}
                        />
                        <input type="number" placeholder="Original Price"
                            value={form.originalPrice}
                            onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                        />
                        <input type="number" placeholder="Discount %"
                            value={form.discount}
                            onChange={(e) => setForm({ ...form, discount: e.target.value })}
                        />
                    </div>
                    <select required value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}>
                        <option value="">Select Category</option>
                        {categories.map((c) => (
                            <option key={c._id} value={c._id}>{c.name}</option>
                        ))}
                    </select>
                    <input type="text" placeholder='Sizes (S,M,L,XL)'
                        value={form.sizes}
                        onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                    />
                    <input type="text" placeholder='Colors (#fff,#000)'
                        value={form.colors}
                        onChange={(e) => setForm({ ...form, colors: e.target.value })}
                    />
                    <div className="checkbox-row">
                        <label>
                            <input type="checkbox" checked={form.inStock}
                                onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
                            /> In Stock
                        </label>
                        <label>
                            <input type="checkbox" checked={form.isTrending}
                                onChange={(e) => setForm({ ...form, isTrending: e.target.checked })}
                            /> Trending
                        </label>
                    </div>
                    <input type="file" accept="image/*" multiple
                        onChange={(e) => setImages(Array.from(e.target.files))}
                    />
                    <div className="form-btns">
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? "Saving..." : editId ? "Update" : "Add Product"}
                        </button>
                        {editId && (
                            <button type="button" className="btn-secondary"
                                onClick={() => setEditId(null)}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="table-card">
                <table className="crud-table">
                    <thead>
                        <tr>
                            <th>Image</th><th>Name</th><th>Price</th>
                            <th>Category</th><th>Stock</th><th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p._id}>
                                <td>
                                    {p.images?.[0] && (
                                        <img src={`http://localhost:5000${p.images[0]}`}
                                            alt={p.name} className="table-img" />
                                    )}
                                </td>
                                <td>{p.name}</td>
                                <td>₹{p.price}</td>
                                <td>{p.category?.name || "-"}</td>
                                <td>{p.inStock ? "✅" : "❌"}</td>
                                <td>
                                    <button className="btn-edit" onClick={() => handleEdit(p)}>Edit</button>
                                    <button className="btn-delete" onClick={() => handleDelete(p._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Products;