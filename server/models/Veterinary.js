const mongoose = require("mongoose");

const veterinarySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Veterinarian name is required"],
      trim: true,
    },

    clinicName: {
      type: String,
      required: [true, "Clinic name is required"],
      trim: true,
    },

    specialization: {
      type: String,
      required: [true, "Specialization is required"],
      enum: [
        "Surgery",
        "Lameness",
        "Reproductive Care",
        "Dental Care",
        "Emergency Care",
        "General Checkup",
        "Vaccination",
        "Other",
      ],
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },

    contact: {
      type: String,
      required: [true, "Contact is required"],
      trim: true,
    },

    availability: {
      type: String,
      required: [true, "Availability is required"],
      enum: ["Available", "Busy", "Part-time", "Emergency Only", "Not Available"],
      default: "Available",
    },

    emergencyAvailable: {
      type: Boolean,
      default: false,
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

veterinarySchema.index({
  name: "text",
  clinicName: "text",
  specialization: "text",
  location: "text",
  description: "text",
});

module.exports = mongoose.model("Veterinary", veterinarySchema);