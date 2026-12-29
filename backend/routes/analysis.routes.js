
const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

const {
    analyzeFoodLabel
} = require("../controllers/analysis.controller");

// Analyze uploaded food label
router.post(
    "/analyze",
    protect,
    upload.single("image"),
    analyzeFoodLabel
);

module.exports = router;
