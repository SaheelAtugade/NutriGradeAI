
const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/role.middleware");

const {
    getAdminStats,
    getAllUsers,
    getAllAnalyses
} = require("../controllers/admin.controller");

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorizeRoles("admin"));

// Dashboard statistics
router.get("/stats", getAdminStats);

// All registered users
router.get("/users", getAllUsers);

// All food analysis records
router.get("/analyses", getAllAnalyses);

module.exports = router;
