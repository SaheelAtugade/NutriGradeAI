
const extractNutrition = require("../services/gemini.service");
const processNutrition = require("../services/nutrition.service");
const predictGrade = require("../services/ml.service");

const Analysis = require("../models/analysis.model");
const fs = require("fs/promises");

const analyzeFoodLabel = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Please upload a nutrition label image."
        });
    }

    try {
        // Step 1: Extract nutrition using Gemini
        const extractedData = await extractNutrition(
            req.file.path,
            req.file.mimetype
        );

        // Step 2: Standardize nutrition values per 100g
        const nutritionFeatures = processNutrition(extractedData);

        // Step 3: Predict grade using Python ML API
        const predictedGrade = await predictGrade(nutritionFeatures);

        // Step 4: Save analysis in MongoDB
        const analysis = await Analysis.create({
            userId: req.user._id,
            nutrition: {
                energy_kcal: nutritionFeatures["energy-kcal_100g"],
                total_fat_g: nutritionFeatures["fat_100g"],
                saturated_fat_g: nutritionFeatures["saturated-fat_100g"],
                total_sugars_g: nutritionFeatures["sugars_100g"],
                dietary_fibre_g: nutritionFeatures["fiber_100g"],
                protein_g: nutritionFeatures["proteins_100g"],
                salt_g: nutritionFeatures["salt_100g"]
            },
            predictedGrade
        });

        return res.status(200).json({
            success: true,
            message: "Food label analyzed successfully.",
            analysisId: analysis._id,
            predictedGrade,
            nutrition: nutritionFeatures
        });

    } catch (error) {
        console.error("Analysis error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message || "Food analysis failed."
        });

    } finally {
        try {
            await fs.unlink(req.file.path);
        } catch (error) {
            console.error("Temporary image cleanup failed:", error.message);
        }
    }
};

module.exports = {
    analyzeFoodLabel
};
