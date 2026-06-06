const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
    getBanners, addBanner, updateBanner, deleteBanner,
} = require("../controllers/bannerController");

router.get("/", getBanners);
router.post("/", upload.single("image"), addBanner);
router.put("/:id", upload.single("image"), updateBanner);
router.delete("/:id", deleteBanner);

module.exports = router;