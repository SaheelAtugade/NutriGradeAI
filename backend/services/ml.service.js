
const axios = require("axios");

const mlApiUrl = process.env.ML_API_URL || "http://127.0.0.1:5001";

const predictGrade = async (nutritionFeatures) => {
    try {
        const response = await axios.post(
            `${mlApiUrl.replace(/\/$/, "")}/predict`,
            nutritionFeatures,
            {
                timeout: 15000,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        if (!response.data.success) {
            throw new Error("ML prediction failed.");
        }

        return response.data.predicted_grade.toUpperCase();

    } catch (error) {
        console.error(
            "ML API error:",
            error.response?.data || error.message
        );

        throw new Error("Unable to predict Nutri-Score grade.");
    }
};

module.exports = predictGrade;
