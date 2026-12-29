
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import json
import os

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "model")

# Load saved Decision Tree model
model = joblib.load(
    os.path.join(MODEL_DIR, "final_food_label_model.pkl")
)

# Load training median values
with open(
    os.path.join(MODEL_DIR, "median_values.json"),
    "r"
) as file:
    median_values = json.load(file)


FEATURES = [
    "energy-kcal_100g",
    "fat_100g",
    "saturated-fat_100g",
    "sugars_100g",
    "fiber_100g",
    "proteins_100g",
    "salt_100g"
]


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "success": True,
        "message": "NutriGrade ML API is running."
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "Nutrition data is required."
            }), 400

        # Prepare seven ML features
        input_data = {}

        for feature in FEATURES:
            input_data[feature] = data.get(feature)

        # Create DataFrame
        df = pd.DataFrame([input_data], columns=FEATURES)

        # Convert values to numeric
        df = df.apply(pd.to_numeric, errors="coerce")

        # Apply training medians to missing values
        df = df.fillna(pd.Series(median_values))

        # Predict Nutri-Score
        prediction = model.predict(df)[0]

        return jsonify({
            "success": True,
            "predicted_grade": str(prediction)
        }), 200

    except Exception as error:
        print("Prediction error:", str(error))

        return jsonify({
            "success": False,
            "message": "Prediction failed."
        }), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5001)), debug=False)
