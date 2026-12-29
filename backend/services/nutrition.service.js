
const processNutrition = (data) => {
    const {
        energy_kcal,
        total_fat_g,
        saturated_fat_g,
        total_sugars_g,
        dietary_fibre_g,
        protein_g,
        sodium_mg,
        basis,
        serving_size_g
    } = data;

    // Validate serving information
    if (
        basis === "per serving" &&
        (!serving_size_g || serving_size_g <= 0)
    ) {
        throw new Error("Valid serving size is required for conversion.");
    }

    if (!["per 100g", "per serving"].includes(basis)) {
        throw new Error("Unknown nutrition basis. Cannot standardize values.");
    }

    // Convert per-serving values to per-100g
    const toPer100g = (value) => {
        if (value === null || value === undefined) {
            return null;
        }

        if (basis === "per 100g") {
            return value;
        }

        return (value / serving_size_g) * 100;
    };

    // Convert sodium (mg) to salt (g)
    const saltPer100g = sodium_mg === null || sodium_mg === undefined
        ? null
        : toPer100g(sodium_mg) * 2.5 / 1000;

    return {
        "energy-kcal_100g": toPer100g(energy_kcal),
        "fat_100g": toPer100g(total_fat_g),
        "saturated-fat_100g": toPer100g(saturated_fat_g),
        "sugars_100g": toPer100g(total_sugars_g),
        "fiber_100g": toPer100g(dietary_fibre_g),
        "proteins_100g": toPer100g(protein_g),
        "salt_100g": saltPer100g
    };
};

module.exports = processNutrition;
