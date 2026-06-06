const Banner = require("../models/Banner");

// GET all banners
const getBanners = async (req, res, next) => {
    try {
        const banners = await Banner.find().sort({ order: 1 });
        res.json({ success: true, data: banners });
    } catch (error) {
        next(error);
    }
};

// POST add banner
const addBanner = async (req, res, next) => {
    try {
        const { title, link, isActive, order } = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : "";

        if (!image) {
            res.status(400);
            throw new Error("Banner image is required");
        }

        const banner = await Banner.create({ title, image, link, isActive, order });
        res.status(201).json({ success: true, data: banner });
    } catch (error) {
        next(error);
    }
};

// PUT edit banner
const updateBanner = async (req, res, next) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (!banner) {
            res.status(404);
            throw new Error("Banner not found");
        }

        const { title, link, isActive, order } = req.body;
        if (req.file) banner.image = `/uploads/${req.file.filename}`;
        if (title) banner.title = title;
        if (link !== undefined) banner.link = link;
        if (isActive !== undefined) banner.isActive = isActive;
        if (order !== undefined) banner.order = order;

        const updated = await banner.save();
        res.json({ success: true, data: updated });
    } catch (error) {
        next(error);
    }
};

// DELETE banner
const deleteBanner = async (req, res, next) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (!banner) {
            res.status(404);
            throw new Error("Banner not found");
        }
        await banner.deleteOne();
        res.json({ success: true, message: "Banner deleted" });
    } catch (error) {
        next(error);
    }
};

module.exports = { getBanners, addBanner, updateBanner, deleteBanner };