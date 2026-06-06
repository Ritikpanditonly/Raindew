const Category = require("../models/Category");

const getCategories = async (req, res, next) => {
    try {
        const categories = await Category.find();
        res.json({ success: true, data: categories });
    } catch (error) {
        next(error);
    }
};

const addCategory = async (req, res, next) => {
    try {
        const { name, isActive } = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : "";
        const category = await Category.create({ name, image, isActive });
        res.status(201).json({ success: true, data: category });
    } catch (error) {
        next(error);
    }
};

const updateCategory = async (req, res, next) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            res.status(404);
            throw new Error("Category not found");
        }
        const { name, isActive } = req.body;
        if (req.file) category.image = `/uploads/${req.file.filename}`;
        if (name) category.name = name;
        if (isActive !== undefined) category.isActive = isActive;

        const updated = await category.save();
        res.json({ success: true, data: updated });
    } catch (error) {
        next(error);
    }
};

const deleteCategory = async (req, res, next) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            res.status(404);
            throw new Error("Category not found");
        }
        await category.deleteOne();
        res.json({ success: true, message: "Category deleted" });
    } catch (error) {
        next(error);
    }
};

module.exports = { getCategories, addCategory, updateCategory, deleteCategory };