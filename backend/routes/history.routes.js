
const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");

const {
    getAnalysisHistory,
    getAnalysisById
} = require("../controllers/history.controller");

// Get all analyses of logged-in user
router.get("/", protect, getAnalysisHistory);

// Get a specific analysis
router.get("/:id", protect, getAnalysisById);

module.exports = router;
