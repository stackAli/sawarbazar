const Veterinary = require("../models/Veterinary");

// @desc    Create vet profile
// @route   POST /api/vets
// @access  Private
const createVet = async (req, res) => {
  try {
    const {
      name,
      clinicName,
      specialization,
      location,
      contact,
      availability,
      emergencyAvailable,
      description,
      imageUrl,
    } = req.body;

    if (
      !name ||
      !clinicName ||
      !specialization ||
      !location ||
      !contact ||
      !availability ||
      !description
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const vet = await Veterinary.create({
      name,
      clinicName,
      specialization,
      location,
      contact,
      availability,
      emergencyAvailable: Boolean(emergencyAvailable),
      description,
      imageUrl,
      user: req.user._id,
    });

    return res.status(201).json(vet);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create veterinary profile",
      error: error.message,
    });
  }
};

// @desc    Get all vet profiles
// @route   GET /api/vets
// @access  Public
const getVets = async (req, res) => {
  try {
    const {
      search,
      specialization,
      availability,
      location,
      emergencyAvailable,
    } = req.query;

    const query = {};

    if (search && search.trim() !== "") {
      query.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { clinicName: { $regex: search.trim(), $options: "i" } },
        { specialization: { $regex: search.trim(), $options: "i" } },
        { location: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } },
      ];
    }

    if (specialization && specialization.trim() !== "") {
      query.specialization = specialization.trim();
    }

    if (availability && availability.trim() !== "") {
      query.availability = availability.trim();
    }

    if (location && location.trim() !== "") {
      query.location = { $regex: location.trim(), $options: "i" };
    }

    if (emergencyAvailable === "true") {
      query.emergencyAvailable = true;
    }

    const vets = await Veterinary.find(query)
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(vets);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch veterinary profiles",
      error: error.message,
    });
  }
};

// @desc    Get single vet profile
// @route   GET /api/vets/:id
// @access  Public
const getVetById = async (req, res) => {
  try {
    const vet = await Veterinary.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!vet) {
      return res.status(404).json({
        message: "Veterinary profile not found",
      });
    }

    return res.status(200).json(vet);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch veterinary profile",
      error: error.message,
    });
  }
};

// @desc    Update vet profile
// @route   PUT /api/vets/:id
// @access  Private
const updateVet = async (req, res) => {
  try {
    const vet = await Veterinary.findById(req.params.id);

    if (!vet) {
      return res.status(404).json({
        message: "Veterinary profile not found",
      });
    }

    if (
      vet.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to update this veterinary profile",
      });
    }

    const updatedVet = await Veterinary.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json(updatedVet);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update veterinary profile",
      error: error.message,
    });
  }
};

// @desc    Delete vet profile
// @route   DELETE /api/vets/:id
// @access  Private
const deleteVet = async (req, res) => {
  try {
    const vet = await Veterinary.findById(req.params.id);

    if (!vet) {
      return res.status(404).json({
        message: "Veterinary profile not found",
      });
    }

    if (
      vet.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to delete this veterinary profile",
      });
    }

    await vet.deleteOne();

    return res.status(200).json({
      message: "Veterinary profile deleted successfully",
      id: req.params.id,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete veterinary profile",
      error: error.message,
    });
  }
};

module.exports = {
  createVet,
  getVets,
  getVetById,
  updateVet,
  deleteVet,
};