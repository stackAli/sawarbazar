const mongoose = require("mongoose");

const trainerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Trainer name is required"],
      trim: true,
    },

    specialization: {
      type: String,
      required: [true, "Specialization is required"],
      enum: [
        "Polo",
        "Tent Pegging",
        "Endurance Riding",
        "Basic Riding",
        "Competition Preparation",
        "Horse Handling",
        "Other",
      ],
    },

    experienceYears: {
      type: Number,
      required: [true, "Experience is required"],
      min: 0,
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },

    availability: {
      type: String,
      required: [true, "Availability is required"],
      enum: ["Available", "Busy", "Part-time", "Not Available"],
      default: "Available",
    },

    contact: {
      type: String,
      required: [true, "Contact is required"],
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

trainerSchema.index({
  name: "text",
  specialization: "text",
  location: "text",
  description: "text",
});

module.exports = mongoose.model("Trainer", trainerSchema);