const mongoose = require("mongoose");

const horseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Horse title is required"],
      trim: true,
    },

    breed: {
      type: String,
      required: [true, "Breed is required"],
      trim: true,
    },

    age: {
      type: Number,
      required: [true, "Age is required"],
      min: 0,
    },

    gender: {
      type: String,
      required: [true, "Gender is required"],
      enum: ["Male", "Female", "Stallion", "Mare", "Gelding"],
    },

    trainingLevel: {
      type: String,
      required: [true, "Training level is required"],
      enum: ["Untrained", "Basic Riding", "Intermediate", "Advanced", "Competition Ready"],
    },

    discipline: {
      type: String,
      required: [true, "Discipline is required"],
      enum: ["Tent Pegging", "Polo", "Racing", "Dressage", "Endurance", "Basic Riding"],
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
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

horseSchema.index({
  title: "text",
  breed: "text",
  location: "text",
  discipline: "text",
});

module.exports = mongoose.model("Horse", horseSchema);