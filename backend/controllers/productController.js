const Product = require("../models/Product");

// GET all products (with optional filters)
const getProducts = async (req, res, next) => {
    try {
        const { category, isTrending, inStock, search } = req.query;
        const filter = {};
        if (category) filter.category = category;
        if (isTrending) filter.isTrending = isTrending === "true";
        if (inStock) filter.inStock = inStock === "true";
        if (search) filter.name = { $regex: search, $options: "i" };

        const products = await Product.find(filter).populate("category", "name");
        res.json({ success: true, data: products });
    } catch (error) {
        next(error);
    }
};

// GET single product
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id).populate(
            "category",
            "name"
        );
        if (!product) {
            res.status(404);
            throw new Error("Product not found");
        }
        res.json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

// POST add product
const addProduct = async (req, res, next) => {
    try {
        const {
            name, description, price, originalPrice,
            discount, category, rating, reviews,
            sizes, colors, inStock, isTrending,
        } = req.body;

        const images = req.files
            ? req.files.map((f) => `/uploads/${f.filename}`)
            : [];

        const product = await Product.create({
            name, description, price, originalPrice,
            discount, category, rating, reviews,
            sizes: sizes ? JSON.parse(sizes) : [],
            colors: colors ? JSON.parse(colors) : [],
            images, inStock, isTrending,
        });

        res.status(201).json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

// PUT edit product
const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            res.status(404);
            throw new Error("Product not found");
        }

        const fields = [
            "name", "description", "price", "originalPrice",
            "discount", "category", "rating", "reviews", "inStock", "isTrending",
        ];
        fields.forEach((f) => {
            if (req.body[f] !== undefined) product[f] = req.body[f];
        });

        if (req.body.sizes) product.sizes = JSON.parse(req.body.sizes);
        if (req.body.colors) product.colors = JSON.parse(req.body.colors);
        if (req.files && req.files.length > 0) {
            product.images = req.files.map((f) => `/uploads/${f.filename}`);
        }

        const updated = await product.save();
        res.json({ success: true, data: updated });
    } catch (error) {
        next(error);
    }
};

// DELETE product
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            res.status(404);
            throw new Error("Product not found");
        }
        await product.deleteOne();
        res.json({ success: true, message: "Product deleted" });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProducts, getProductById,
    addProduct, updateProduct, deleteProduct,
};