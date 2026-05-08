const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Medicine name is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Dewormer",
        "Antibiotic",
        "Pain Relief",
        "Anti-inflammatory",
        "Wound Care",
        "Skin Treatment",
        "Vitamin",
        "Mineral Injection",
        "Digestive Treatment",
        "Other",
      ],
    },

    usage: {
      type: String,
      required: [true, "Usage is required"],
      trim: true,
    },

    dosageInfo: {
      type: String,
      required: [true, "Dosage information is required"],
      trim: true,
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },

    vendorName: {
      type: String,
      required: [true, "Vendor name is required"],
      trim: true,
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

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

medicineSchema.index({
  name: "text",
  category: "text",
  usage: "text",
  vendorName: "text",
  location: "text",
  description: "text",
});

module.exports = mongoose.model("Medicine", medicineSchema);