import API from "../api/axios";

export const getProducts = async (params = {}) => {
    const res = await API.get("/products", { params });
    return res.data.data;
};

export const getProductById = async (id) => {
    const res = await API.get(`/products/${id}`);
    return res.data.data;
};

export const searchProducts = async (query) => {
    const res = await API.get("/products");
    return res.data.data.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
    );
};