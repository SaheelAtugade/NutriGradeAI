const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    nutrition: {
      energy_kcal: {
        type: Number,
        default: null,
      },
      total_fat_g: {
        type: Number,
        default: null,
      },
      saturated_fat_g: {
        type: Number,
        default: null,
      },
      total_sugars_g: {
        type: Number,
        default: null,
      },
      dietary_fibre_g: {
        type: Number,
        default: null,
      },
      protein_g: {
        type: Number,
        default: null,
      },
      salt_g: { 
        type: Number,
         default: null 
      },
    },

    predictedGrade: {
      type: String,
      enum: ["A", "B", "C", "D", "E"],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Analysis", analysisSchema);
