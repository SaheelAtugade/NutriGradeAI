
const { GoogleGenAI } = require("@google/genai");
const fs = require("fs/promises");

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from .env");
}

const ai = new GoogleGenAI({ apiKey });

const extractNutrition = async (imagePath, mimeType) => {
    try {
        const imageBuffer = await fs.readFile(imagePath);

        const base64Image = imageBuffer.toString("base64");

        const prompt = `
You are a food nutrition label data extraction system.

Extract nutritional information from the uploaded nutrition facts label.

Return ONLY valid JSON with these fields:

{
    "energy_kcal": number or null,
    "total_fat_g": number or null,
    "saturated_fat_g": number or null,
    "total_sugars_g": number or null,
    "dietary_fibre_g": number or null,
    "protein_g": number or null,
    "sodium_mg": number or null,
    "basis": "per 100g" or "per serving" or "unknown",
    "serving_size_g": number or null,
    "uncertain_fields": []
}

Rules:
- Extract only values visible on the nutrition facts label.
- Do not guess or invent missing values.
- Use null when a value is unavailable.
- Do not confuse total fat with saturated fat.
- Do not confuse total sugars with added sugars.
- Keep sodium in milligrams.
- Keep energy in kilocalories.
- If the label is unclear, add the field name to uncertain_fields.
- Identify whether values are per 100g or per serving.
- Return valid JSON only.
`;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: [
                {
                    role: "user",
                    parts: [
                        { text: prompt },
                        {
                            inlineData: {
                                mimeType,
                                data: base64Image
                            }
                        }
                    ]
                }
            ],
            config: {
                responseMimeType: "application/json"
            }
        });

        return JSON.parse(response.text);

    } catch (error) {
        console.error("Gemini extraction error:", error.message);
        throw new Error("Failed to extract nutrition information.");
    }
};

module.exports = extractNutrition;
