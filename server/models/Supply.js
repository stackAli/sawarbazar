const mongoose = require("mongoose");

const supplySchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Hay",
        "Grains",
        "Barley",
        "Oats",
        "Corn Mix",
        "Salt Lick",
        "Supplement",
        "Bedding Material",
        "Straw",
        "Sawdust",
        "Other",
      ],
    },

    vendorName: {
      type: String,
      required: [true, "Vendor name is required"],
      trim: true,
    },

    quantity: {
      type: String,
      required: [true, "Quantity is required"],
      trim: true,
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

supplySchema.index({
  productName: "text",
  category: "text",
  vendorName: "text",
  location: "text",
  description: "text",
});

module.exports = mongoose.model("Supply", supplySchema);