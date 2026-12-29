
const User = require("../models/user.model");
const Analysis = require("../models/analysis.model");

// Get dashboard statistics
const getAdminStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalAnalyses = await Analysis.countDocuments();

        return res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalAnalyses
            }
        });

    } catch (error) {
        console.error("Admin stats error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics."
        });
    }
};

// Get all registered users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: users.length,
            users
        });

    } catch (error) {
        console.error("Get users error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch users."
        });
    }
};

// Get all food analysis records
const getAllAnalyses = async (req, res) => {
    try {
        const analyses = await Analysis.find()
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: analyses.length,
            analyses
        });

    } catch (error) {
        console.error("Get analyses error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch analysis records."
        });
    }
};

module.exports = {
    getAdminStats,
    getAllUsers,
    getAllAnalyses
};
