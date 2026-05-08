const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Equipment name is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Saddle",
        "Bridle",
        "Bit",
        "Stirrup",
        "Polo Equipment",
        "Rider Safety",
        "Grooming Tool",
        "Stable Tool",
        "Training Gear",
        "Other",
      ],
    },

    condition: {
      type: String,
      required: [true, "Condition is required"],
      enum: ["New", "Used", "Refurbished"],
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    imageUrl: {
      type: String,
      default: "",
    },

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

equipmentSchema.index({
  name: "text",
  category: "text",
  location: "text",
  description: "text",
});

module.exports = mongoose.model("Equipment", equipmentSchema);