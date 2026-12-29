
const Analysis = require("../models/analysis.model");

// Get logged-in user's analysis history
const getAnalysisHistory = async (req, res) => {
    try {
        const analyses = await Analysis.find({
            userId: req.user._id
        })
            .select("nutrition predictedGrade createdAt")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: analyses.length,
            analyses
        });

    } catch (error) {
        console.error("History error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch analysis history."
        });
    }
};

// Get one analysis by ID
const getAnalysisById = async (req, res) => {
    try {
        const analysis = await Analysis.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!analysis) {
            return res.status(404).json({
                success: false,
                message: "Analysis not found."
            });
        }

        return res.status(200).json({
            success: true,
            analysis
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch analysis."
        });
    }
};

module.exports = {
    getAnalysisHistory,
    getAnalysisById
};
